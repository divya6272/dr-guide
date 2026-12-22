/**
 * app.js — renders the page from content/content.js and wires the interactions.
 * Pure logic lives in lib/; this file only builds DOM and handles events.
 */
import { h, mount, icon } from './dom.js';
import { initReveal, initScrollProgress } from './fx.js';
import { buildMatrix, qrSvgElement, qrPngDataUrl } from './qr-view.js';
import { SITE, UI, EDU, WHY, PLANS, FAQS, MYTH_FACT, STAGE_RESULTS } from '../content/content.js';
import { whatsappLink, telLink, instagramLink, youtubeLink, mapsLink } from '../lib/links.js';
import { scoreMythFact, recommendStage } from '../lib/quiz.js';
import { matchFaq } from '../lib/faq.js';
import { triage, SAFETY_REPLY } from '../lib/safety.js';

const $ = (id) => document.getElementById(id);
const clinic = SITE.clinic;
const WHY_ICONS = ['understand', 'recovery', 'precautions', 'physio', 'online'];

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
const pad = (n) => String(n).padStart(2, '0');
const register = (message) => whatsappLink(clinic.whatsapp, message ?? t(UI.registerMessage));
const formUrl = SITE.registerUrl;
const feeText = () => (SITE.session.fee ? t(SITE.session.fee) : t(UI.feeAsk));
const btn = (label, href, cls = 'btn') => h('a', { class: cls, href, target: '_blank', rel: 'noopener noreferrer' }, label);

/* ---------- chrome and hero ---------- */
function renderChrome() {
  document.documentElement.lang = state.lang;
  $('skip').textContent = t(UI.skip);
  $('brand-sub').textContent = t(clinic.tagline);
  $('lang-btn').textContent = t(UI.langSwitch);
  $('lang-btn').setAttribute('lang', state.lang === 'en' ? 'hi' : 'en');
  $('font-dec').setAttribute('aria-label', t(UI.textSmaller));
  $('font-inc').setAttribute('aria-label', t(UI.textLarger));
  $('ribbon').hidden = SITE.approved;
  $('ribbon').textContent = t(UI.draft);
  $('footer-text').textContent = t(UI.footer);
  $('staff-link').textContent = t(UI.staffLink);
  mount($('nav'),
    [['#plans', UI.navPlans], ['#why', UI.navWhy], ['#dr', UI.navDr], ['#quiz', UI.navQuiz], ['#ask', UI.navAsk]].map(([href, label]) => h('a', { href }, t(label))),
    btn(t(UI.register), formUrl, 'nav-cta'));
  mount($('sticky'),
    btn(fmt(t(UI.stickyRegister), { fee: feeText() }), formUrl, 'btn primary'),
    h('a', { class: 'btn ghost', href: '#plans' }, t(UI.seeAllSessions)));
}

function renderHero() {
  $('hero-kicker').textContent = t(UI.heroKicker);
  $('hero-title').textContent = t(UI.heroTitle);
  $('hero-text').textContent = t(UI.heroText);
  $('hero-photo').alt = t(UI.photoAlt);
  $('badge-a').textContent = `${clinic.doctor}, ${clinic.degree}`;
  $('badge-b').textContent = t(UI.badgeDoctor);
  mount($('hero-chips'), UI.heroChips.map((c) => h('li', {}, t(c))), h('li', {}, `${t(UI.feeLabel)} ${feeText()}`));
  mount($('hero-actions'), btn(t(UI.register), formUrl, 'btn primary'), h('a', { class: 'btn ghost', href: '#plans' }, t(UI.seeAllSessions)));
}

/* ---------- register band: steps and QR ---------- */
const fact = (label, value) => h('div', { class: 'fact' }, h('dt', {}, label), h('dd', {}, value));

let qrMatrix = null;
function matrix() {
  qrMatrix ??= buildMatrix(formUrl);
  return qrMatrix;
}

function downloadQr() {
  const a = h('a', { href: qrPngDataUrl(matrix()), download: 'anksh-dr-webinar-qr.png' });
  document.body.append(a);
  a.click();
  a.remove();
}

function renderPrintSign() {
  mount($('print-sign'),
    h('img', { src: 'assets/logo.png', alt: '', width: '120', height: '120' }),
    h('h2', {}, t(UI.qrTitle)),
    qrSvgElement(matrix(), t(UI.qrAlt)),
    h('p', { class: 'sign-sub' }, t(UI.signSub)),
    h('p', { class: 'sign-fee' }, `${t(UI.feeLabel)}: ${feeText()}`),
    h('p', {}, `${clinic.doctor}, ${clinic.degree} · ${clinic.name}`),
    h('p', {}, `WhatsApp +91 ${clinic.phones[1]} · Instagram @${clinic.instagram}`));
}

function renderRegister() {
  mount($('register'), h('div', { class: 'band-inner' },
    h('div', {},
      h('span', { class: 'every' }, t(UI.whenValue)),
      h('h2', { id: 'session-title' }, t(UI.sessionTitle)),
      h('dl', { class: 'facts' },
        fact(t(UI.whenLabel), t(UI.whenValue)),
        fact(t(UI.modeLabel), t(UI.modeValue)),
        fact(t(UI.joinLabel), t(UI.joinValue)),
        fact(t(UI.feeLabel), feeText())),
      h('h3', { class: 'steps-title' }, t(UI.howTitle)),
      h('ol', { class: 'steps' }, UI.howSteps.map((s) => h('li', {}, t(s)))),
      h('div', { class: 'actions' }, btn(t(UI.register), formUrl, 'btn primary'))),
    h('div', { class: 'qr-card' },
      h('h3', {}, t(UI.qrTitle)),
      h('div', { class: 'qr-frame' }, qrSvgElement(matrix(), t(UI.qrAlt))),
      h('p', { class: 'muted' }, t(UI.qrText)),
      h('div', { class: 'qr-actions' },
        btn(t(UI.qrOpen), formUrl, 'btn ghost small'),
        h('button', { type: 'button', class: 'btn ghost small', onclick: downloadQr }, t(UI.qrDownload)),
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => window.print() }, t(UI.qrPrint))))));
  renderPrintSign();
}

/* ---------- the three ways to work with Dr. Shanu ---------- */
function renderPlans() {
  $('plans-title').textContent = t(UI.plansTitle);
  $('plans-intro').textContent = t(UI.plansIntro);
  mount($('plans-list'), PLANS.map((p, i) => h('li', { class: `plan plan-${p.id}` },
    h('div', { class: 'plan-top' }, h('span', { class: 'step' }, fmt(t(UI.stepWord), { n: i + 1 })), h('span', { class: 'price' }, t(p.fee))),
    h('h3', {}, t(p.title)),
    h('p', {}, t(p.text)),
    h('ul', { class: 'plan-points' }, p.points.map((x) => h('li', {}, t(x)))),
    p.id === 'webinar'
      ? btn(t(UI.register), formUrl, 'btn primary')
      : btn(t(UI.book), whatsappLink(clinic.whatsapp, t(p.message)), 'btn ghost'))));
}

function renderTeam() {
  $('team-title').textContent = t(UI.teamTitle);
  $('team-photo').alt = t(UI.teamAlt);
  $('team-tagline').textContent = t(UI.teamTagline);
  mount($('team-chips'), UI.teamChips.map((c) => h('li', {}, t(c))));
}

/* ---------- why join (bento) ---------- */
function renderWhy() {
  $('why-title').textContent = t(UI.whyTitle);
  $('why-intro').textContent = t(UI.whyIntro);
  mount($('why-list'), WHY.map((w, i) => h('li', { class: `tile tile-${i + 1}` },
    h('span', { class: 'tile-icon' }, icon(WHY_ICONS[i] ?? 'understand')),
    h('h3', {}, t(w.title)),
    h('p', {}, t(w.text)))));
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
function progressBar(done, total) {
  const bar = h('span', { class: 'bar' });
  bar.style.setProperty('--w', `${(done / total) * 100}%`);
  return h('div', { class: 'progress', role: 'img', 'aria-label': fmt(t(UI.quizProgress), { n: done, t: total }) }, bar);
}

function renderMythFact() {
  const score = scoreMythFact(MYTH_FACT, state.mf);
  const done = Object.keys(state.mf).length;
  return [
    progressBar(done, MYTH_FACT.length),
    ...MYTH_FACT.map((q) => {
      const picked = state.mf[q.id];
      const right = picked === q.answer;
      return h('article', { class: `card${picked ? (right ? ' right' : ' wrong') : ''}` },
        h('p', { class: 'statement' }, t(q.statement)),
        h('div', { class: 'choices' }, ['myth', 'fact'].map((choice) => h('button', {
          type: 'button',
          class: `btn ghost${picked === choice ? ' picked' : ''}`,
          'aria-pressed': String(picked === choice),
          disabled: picked !== undefined,
          onclick: () => { state.mf[q.id] = choice; renderQuiz(); $(`mf-${q.id}`)?.focus(); },
        }, t(UI[choice])))),
        h('p', { id: `mf-${q.id}`, class: `feedback ${picked ? (right ? 'good' : 'bad') : ''}`, tabindex: '-1', role: 'status' },
          picked ? `${right ? t(UI.rightAnswer) : t(UI.wrongAnswer)} ${t(q.explain)}` : ''));
    }),
    done === MYTH_FACT.length ? h('p', { class: 'score', role: 'status' }, fmt(t(UI.scoreText), { n: score.correct, t: score.total })) : null,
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
  return (stage === 'delivered' ? [delivery, since] : [stage]).map((p) => t(UI.aboutParts[p])).join(', ');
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
        result.rec.key === 'pre'
          ? btn(t(UI.askClinic), register(), 'btn primary')
          : [
            btn(t(UI.register), formUrl, 'btn primary'),
            h('p', { class: 'muted' }, t(UI.quizResultPersonal)),
            btn(t(UI.book), register(fmt(t(UI.registerMessageWith), { about: aboutText() })), 'btn ghost'),
          ],
      ]) : null),
  ];
}

function renderQuiz() {
  $('quiz-title').textContent = t(UI.quizTitle);
  tabs($('quiz-tabs'), [['myth', t(UI.tabMyth)], ['stage', t(UI.tabStage)]], state.quizTab, (k) => { state.quizTab = k; renderQuiz(); });
  mount($('quiz-body'), state.quizTab === 'myth' ? renderMythFact() : renderStageQuiz());
}

/* ---------- FAQ ---------- */
function renderFaq() {
  $('faq-title').textContent = t(UI.faqTitle);
  mount($('faq-list'), FAQS.map((f) => h('details', {}, h('summary', {}, t(f.q)), h('p', {}, t(f.a)))));
}

/* ---------- GenAI assistant ---------- */
function renderChat() {
  $('ai-badge').textContent = t(UI.aiBadge);
  $('ask-title').textContent = t(UI.askTitle);
  $('ask-hint').textContent = t(UI.aiSub);
  $('chat-label').textContent = t(UI.askPlaceholder);
  $('chat-input').placeholder = t(UI.askPlaceholder);
  $('chat-send').textContent = t(UI.ask);
  mount($('chips'), ['when', 'join', 'fee', 'what'].map((id) => {
    const f = FAQS.find((x) => x.id === id);
    return h('button', { type: 'button', class: 'chip', onclick: () => send(t(f.q)) }, t(f.q));
  }));
  const label = { ai: UI.sourceAi, faq: UI.sourceFaq, safety: UI.sourceSafety };
  mount($('chat-log'), state.chat.map((m) => h('div', { class: `msg ${m.role}` },
    m.thinking
      ? h('span', { class: 'dots', role: 'img', 'aria-label': t(UI.thinking) }, h('i'), h('i'), h('i'))
      : h('p', {}, m.text),
    m.source && label[m.source] ? h('span', { class: 'source' }, t(label[m.source])) : null,
    m.askClinic ? btn(t(UI.askClinic), register(), 'btn ghost small') : null)));
  $('chat-log').scrollTop = $('chat-log').scrollHeight;
}

/** Same rules as the server, used when /api/chat cannot be reached. */
function localAnswer(message) {
  const risk = triage(message);
  if (risk) return { answer: SAFETY_REPLY[risk][state.lang], source: 'safety' };
  const faq = matchFaq(message, FAQS);
  return faq ? { answer: t(faq.a), source: 'faq' } : { answer: null, source: 'none' };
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
  state.chat.push({ role: 'user', text: message }, { role: 'assistant', thinking: true });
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
  mount($('contact'), h('div', { class: 'band-inner single' },
    h('div', {},
      h('h2', { id: 'contact-title' }, t(UI.contactTitle)),
      h('p', { class: 'doctor' }, `${clinic.doctor}, ${clinic.degree}`),
      h('p', {}, clinic.address),
      h('div', { class: 'actions wrap' },
        btn('WhatsApp', register(), 'btn primary'),
        ...clinic.phones.map((p) => btn(`${t(UI.call)} ${p}`, telLink(p), 'btn ghost'))),
      h('div', { class: 'actions wrap' },
        btn(t(UI.instagram), instagramLink(clinic.instagram), 'btn ghost'),
        btn(t(UI.youtube), youtubeLink(clinic.youtube), 'btn ghost'),
        btn(t(UI.directions), mapsLink(clinic.address, clinic.mapsUrl), 'btn ghost')))));
}

function renderAll() {
  renderChrome();
  renderHero();
  renderRegister();
  renderWhy();
  renderPlans();
  renderDr();
  renderQuiz();
  renderFaq();
  renderChat();
  renderTeam();
  renderContact();
}

function setFont(step) {
  state.fontStep = Math.max(-1, Math.min(4, step));
  document.documentElement.style.fontSize = `${100 + state.fontStep * 12}%`;
}

function init() {
  renderAll();
  initReveal();
  initScrollProgress($('progress'));
  $('lang-btn').addEventListener('click', () => { state.lang = state.lang === 'en' ? 'hi' : 'en'; renderAll(); });
  $('font-inc').addEventListener('click', () => setFont(state.fontStep + 1));
  $('font-dec').addEventListener('click', () => setFont(state.fontStep - 1));
  $('chat-form').addEventListener('submit', (e) => { e.preventDefault(); send($('chat-input').value); });
}

document.addEventListener('DOMContentLoaded', init);
