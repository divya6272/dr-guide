/**
 * app.js — renders the page from content/content.js and wires the interactions.
 * Pure logic lives in lib/; this file only builds DOM and handles events.
 */
import { h, mount } from './dom.js';
import { SITE, UI, EDU, FAQS, MYTH_FACT, STAGE_RESULTS } from '../content/content.js';
import { whatsappLink, telLink, instagramLink, youtubeLink, mapsLink } from '../lib/links.js';
import { nextSession } from '../lib/session.js';
import { scoreMythFact, recommendStage } from '../lib/quiz.js';
import { matchFaq } from '../lib/faq.js';
import { triage, SAFETY_REPLY } from '../lib/safety.js';

const $ = (id) => document.getElementById(id);
const clinic = SITE.clinic;

const state = {
  lang: (navigator.language ?? 'en').toLowerCase().startsWith('hi') ? 'hi' : 'en',
  edu: 'post',
  quizTab: 'myth',
  mf: {},
  stage: {},
  stageResult: null,
  chat: [],
  busy: false,
  fontStep: 0,
};

const t = (text) => text[state.lang];
const fmt = (text, vars) => Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), text);
const register = (message) => whatsappLink(clinic.whatsapp, message ?? t(UI.registerMessage));
const btn = (label, href, cls = 'btn') => h('a', { class: cls, href, target: '_blank', rel: 'noopener noreferrer' }, label);

/* ---------- chrome, hero ---------- */
function renderChrome() {
  document.documentElement.lang = state.lang;
  $('skip').textContent = t(UI.skip);
  $('brand-sub').textContent = t(clinic.tagline);
  $('lang-btn').textContent = t(UI.langSwitch);
  $('lang-btn').setAttribute('lang', state.lang === 'en' ? 'hi' : 'en');
  $('font-dec').setAttribute('aria-label', t(UI.textSmaller));
  $('font-inc').setAttribute('aria-label', t(UI.textLarger));
  const ribbon = $('ribbon');
  ribbon.hidden = SITE.approved;
  ribbon.textContent = t(UI.draft);
  $('footer-text').textContent = t(UI.footer);
}

function renderHero() {
  $('hero-kicker').textContent = t(UI.heroKicker);
  $('hero-title').textContent = t(UI.heroTitle);
  $('hero-text').textContent = t(UI.heroText);
  $('hero-photo').alt = t(UI.photoAlt);
  $('hero-caption').textContent = `${clinic.doctor}, ${clinic.degree}`;
  mount($('hero-actions'), btn(t(UI.register), register(), 'btn primary'), h('a', { class: 'btn ghost', href: '#quiz' }, t(UI.takeQuiz)));
}

/* ---------- session card ---------- */
function sessionDate() {
  const n = nextSession(new Date(), SITE.session);
  if (n.isLive) return t(UI.liveNow);
  const date = new Intl.DateTimeFormat(state.lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
    .format(new Date(Date.UTC(n.year, n.month - 1, n.day)));
  return n.isToday ? `${t(UI.today)}, ${date}` : date;
}

function fact(label, value) {
  return h('div', { class: 'fact' }, h('dt', {}, label), h('dd', {}, value));
}

function renderSession() {
  mount(
    $('session'),
    h('div', { class: 'band-inner' },
      h('div', {},
        h('h2', { id: 'session-title' }, t(UI.sessionTitle)),
        h('dl', { class: 'facts' },
          fact(t(UI.nextLabel), sessionDate()),
          fact(t(UI.timeLabel), t(UI.timeValue)),
          fact(t(UI.modeLabel), t(UI.modeValue)),
          fact(t(UI.feeLabel), SITE.session.fee ? t(SITE.session.fee) : t(UI.feeAsk)),
        ),
        h('div', { class: 'actions' }, btn(t(UI.register), register(), 'btn primary')),
      ),
      h('div', { class: 'steps-box' },
        h('h3', {}, t(UI.howTitle)),
        h('ol', { class: 'steps' }, UI.howSteps.map((s) => h('li', {}, t(s)))),
      ),
    ),
  );
}

/* ---------- what is DR ---------- */
function tabs(container, items, current, onPick) {
  mount(container, items.map(([key, label]) => h('button', {
    type: 'button', class: `tab${key === current ? ' active' : ''}`, 'aria-pressed': String(key === current), onclick: () => onPick(key),
  }, label)));
}

function renderDr() {
  $('dr-title').textContent = t(UI.drTitle);
  tabs($('dr-tabs'), [['post', t(UI.tabPost)], ['pre', t(UI.tabPre)]], state.edu, (k) => { state.edu = k; renderDr(); });
  mount($('dr-points'), h('h3', {}, t(EDU[state.edu].title)), h('ul', { class: 'points' }, EDU[state.edu].points.map((p) => h('li', {}, t(p)))));
  $('diagrams').setAttribute('aria-label', t(UI.diagramAlt));
  $('cap-normal').textContent = t(UI.diagramNormal);
  $('cap-dr').textContent = t(UI.diagramDr);
  mount($('see-doctor'), h('h3', {}, t(UI.seeDoctorTitle)), h('ul', {}, EDU.seeDoctor.map((s) => h('li', {}, t(s)))));
}

/* ---------- quizzes ---------- */
function renderMythFact() {
  const score = scoreMythFact(MYTH_FACT, state.mf);
  const done = Object.keys(state.mf).length === MYTH_FACT.length;
  return [
    ...MYTH_FACT.map((q) => {
      const picked = state.mf[q.id];
      const right = picked === q.answer;
      return h('article', { class: 'card' },
        h('p', { class: 'statement' }, t(q.statement)),
        h('div', { class: 'choices' }, ['myth', 'fact'].map((choice) => h('button', {
          type: 'button',
          class: `btn ghost${picked === choice ? ' picked' : ''}`,
          'aria-pressed': String(picked === choice),
          disabled: picked !== undefined,
          onclick: () => { state.mf[q.id] = choice; renderQuiz(); $(`mf-${q.id}`)?.focus(); },
        }, t(UI[choice])))),
        h('p', { id: `mf-${q.id}`, class: `feedback ${picked ? (right ? 'good' : 'bad') : ''}`, tabindex: '-1', role: 'status' },
          picked ? `${right ? t(UI.rightAnswer) : t(UI.wrongAnswer)} ${t(q.explain)}` : ''),
      );
    }),
    done ? h('p', { class: 'score', role: 'status' }, fmt(t(UI.scoreText), { n: score.correct, t: score.total })) : null,
  ];
}

function radioGroup(name, legend, options) {
  return h('fieldset', { class: 'group' }, h('legend', {}, legend), options.map((o) => h('label', { class: 'radio' },
    h('input', {
      type: 'radio', name, id: `${name}-${o.value}`, value: o.value, checked: state.stage[name] === o.value,
      onchange: () => { state.stage[name] = o.value; state.stageResult = null; renderQuiz(); $(`${name}-${o.value}`)?.focus(); },
    }), h('span', {}, t(o.label)))));
}

function aboutText() {
  const { stage, delivery, since } = state.stage;
  const parts = stage === 'delivered' ? [delivery, since] : [stage];
  return parts.map((p) => t(UI.aboutParts[p])).join(', ');
}

function renderStageQuiz() {
  const delivered = state.stage.stage === 'delivered';
  const result = state.stageResult;
  return [
    radioGroup('stage', t(UI.q1), UI.stageOptions),
    delivered ? radioGroup('delivery', t(UI.q2), UI.deliveryOptions) : null,
    delivered ? radioGroup('since', t(UI.q3), UI.sinceOptions) : null,
    h('button', {
      class: 'btn primary', type: 'button',
      onclick: () => {
        const rec = recommendStage(state.stage);
        state.stageResult = rec ? { rec } : { error: true };
        renderQuiz();
        $('stage-result')?.focus();
      },
    }, t(UI.seeResult)),
    h('div', { id: 'stage-result', class: 'result', tabindex: '-1', role: 'status' }, result ? (result.error
      ? h('p', {}, t(UI.fillAll))
      : [
        h('h3', {}, t(STAGE_RESULTS[result.rec.key].title)),
        h('p', {}, t(STAGE_RESULTS[result.rec.key].text)),
        result.rec.delivery === 'csection' ? h('p', {}, t(STAGE_RESULTS.csectionNote)) : null,
        h('p', { class: 'muted' }, t(UI.resultNote)),
        btn(t(UI.register), register(fmt(t(UI.registerMessageWith), { about: aboutText() })), 'btn primary'),
      ]) : null),
  ];
}

function renderQuiz() {
  $('quiz-title').textContent = t(UI.quizTitle);
  tabs($('quiz-tabs'), [['myth', t(UI.tabMyth)], ['stage', t(UI.tabStage)]], state.quizTab, (k) => { state.quizTab = k; renderQuiz(); });
  mount($('quiz-body'), state.quizTab === 'myth' ? renderMythFact() : renderStageQuiz());
}

/* ---------- FAQ ---------- */
function faqAnswer(f) {
  return f.id === 'fee' && SITE.session.fee ? t(SITE.session.fee) : t(f.a);
}

function renderFaq() {
  $('faq-title').textContent = t(UI.faqTitle);
  mount($('faq-list'), FAQS.map((f) => h('details', {}, h('summary', {}, t(f.q)), h('p', {}, faqAnswer(f)))));
}

/* ---------- assistant ---------- */
function renderChat() {
  $('ask-title').textContent = t(UI.askTitle);
  $('ask-hint').textContent = t(UI.askHint);
  $('chat-label').textContent = t(UI.askPlaceholder);
  $('chat-input').placeholder = t(UI.askPlaceholder);
  $('chat-send').textContent = t(UI.ask);
  mount($('chips'), ['when', 'join', 'fee'].map((id) => {
    const f = FAQS.find((x) => x.id === id);
    return h('button', { type: 'button', class: 'chip', onclick: () => send(t(f.q)) }, t(f.q));
  }));
  const label = { ai: UI.sourceAi, faq: UI.sourceFaq, safety: UI.sourceSafety };
  mount($('chat-log'), state.chat.map((m) => h('div', { class: `msg ${m.role}` },
    h('p', {}, m.text),
    m.source && label[m.source] ? h('span', { class: 'source' }, t(label[m.source])) : null,
    m.askClinic ? btn(t(UI.askClinic), register(), 'btn ghost small') : null,
  )));
  $('chat-log').scrollTop = $('chat-log').scrollHeight;
}

/** Same rules as the server, used when /api/chat cannot be reached. */
function localAnswer(message) {
  const risk = triage(message);
  if (risk) return { answer: SAFETY_REPLY[risk][state.lang], source: 'safety' };
  const faq = matchFaq(message, FAQS);
  return faq ? { answer: faqAnswer(faq), source: 'faq' } : { answer: null, source: 'none' };
}

async function ask(message) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message, lang: state.lang }), signal: controller.signal,
    });
    const data = await res.json();
    if (res.status === 429 || res.status === 400) return { answer: data.error, source: 'safety' };
    if (!res.ok) throw new Error('bad status');
    return data;
  } catch {
    return localAnswer(message);
  } finally {
    clearTimeout(timer);
  }
}

async function send(raw) {
  const message = String(raw).replace(/\s+/g, ' ').trim();
  if (!message || state.busy) return;
  state.busy = true;
  $('chat-input').value = '';
  $('chat-send').disabled = true;
  state.chat.push({ role: 'user', text: message }, { role: 'assistant', text: t(UI.thinking) });
  renderChat();
  const reply = await ask(message);
  state.chat.pop();
  state.chat.push({ role: 'assistant', text: reply.answer ?? t(UI.noAnswer), source: reply.source, askClinic: reply.source === 'none' });
  state.busy = false;
  $('chat-send').disabled = false;
  renderChat();
  $('chat-input').focus();
}

/* ---------- contact ---------- */
function renderContact() {
  mount($('contact'), h('div', { class: 'band-inner' },
    h('div', {},
      h('h2', { id: 'contact-title' }, t(UI.contactTitle)),
      h('p', { class: 'doctor' }, `${clinic.doctor}, ${clinic.degree}`),
      h('p', {}, clinic.address),
      h('div', { class: 'actions wrap' },
        btn('WhatsApp', register(), 'btn primary'),
        ...clinic.phones.map((p) => btn(`${t(UI.call)} ${p}`, telLink(p), 'btn ghost')),
      ),
      h('div', { class: 'actions wrap' },
        btn(t(UI.instagram), instagramLink(clinic.instagram), 'btn ghost'),
        btn(t(UI.youtube), youtubeLink(clinic.youtube), 'btn ghost'),
        btn(t(UI.directions), mapsLink(clinic.address), 'btn ghost'),
      ),
    ),
  ));
}

function renderAll() {
  renderChrome();
  renderHero();
  renderSession();
  renderDr();
  renderQuiz();
  renderFaq();
  renderChat();
  renderContact();
}

function init() {
  $('lang-btn').addEventListener('click', () => { state.lang = state.lang === 'en' ? 'hi' : 'en'; renderAll(); });
  $('font-inc').addEventListener('click', () => { state.fontStep = Math.min(state.fontStep + 1, 4); document.documentElement.style.fontSize = `${100 + state.fontStep * 12}%`; });
  $('font-dec').addEventListener('click', () => { state.fontStep = Math.max(state.fontStep - 1, -1); document.documentElement.style.fontSize = `${100 + state.fontStep * 12}%`; });
  $('chat-form').addEventListener('submit', (e) => { e.preventDefault(); send($('chat-input').value); });
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
