/**
 * staff.js — Reply Helper for the receptionist. Sends the patient's question to
 * /api/chat in "reply" mode and shows a ready-to-send WhatsApp message.
 */
import { FAQS } from '../content/content.js';
import { matchFaq } from '../lib/faq.js';
import { triage, SAFETY_REPLY } from '../lib/safety.js';

const $ = (id) => document.getElementById(id);
const pick = (obj, lang) => obj[lang] ?? obj.en;
const LINK_LINE = { hinglish: 'Poori jaankari yahan dekhein:', en: 'Full details here:', hi: 'पूरी जानकारी यहाँ देखें:' };
const NO_ANSWER = {
  hinglish: 'Is baare mein hamari team aapko jaldi confirm karegi.',
  en: 'Our team will confirm this for you shortly.',
  hi: 'इस बारे में हमारी टीम जल्द ही आपको बताएगी।',
};

/** Same rules as the server, used if /api/chat cannot be reached. */
function localReply(message, lang) {
  const risk = triage(message);
  if (risk) return { answer: pick(SAFETY_REPLY[risk], lang), source: 'safety' };
  const faq = matchFaq(message, FAQS);
  return { answer: faq ? pick(faq.a, lang) : pick(NO_ANSWER, lang), source: faq ? 'faq' : 'none' };
}

async function draft(message, lang) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message, lang, mode: 'reply' }), signal: controller.signal,
    });
    const data = await res.json();
    if (res.status === 429 || res.status === 400) return { answer: data.error, source: 'safety' };
    if (!res.ok) throw new Error('bad status');
    return data.answer ? data : { answer: pick(NO_ANSWER, lang), source: 'none' };
  } catch {
    return localReply(message, lang);
  } finally {
    clearTimeout(timer);
  }
}

const SOURCE_TEXT = { ai: 'Drafted by AI from the clinic\'s own information. Read it before sending.', faq: 'From the FAQ (AI unavailable). Read it before sending.', safety: 'Safety reply. Please send this as it is.', none: 'No matching information. Read it before sending.' };

function init() {
  $('staff-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = $('patient-msg').value.replace(/\s+/g, ' ').trim();
    if (!message) return;
    const lang = $('reply-lang').value;
    $('draft-btn').disabled = true;
    $('draft-btn').textContent = 'Drafting…';
    const reply = await draft(message, lang);
    const pageUrl = `${location.origin}/`;
    const text = reply.source === 'safety' ? reply.answer : `${reply.answer}\n\n${pick(LINK_LINE, lang)} ${pageUrl}`;
    $('reply-text').textContent = text;
    $('reply-source').textContent = SOURCE_TEXT[reply.source];
    $('wa-btn').href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    $('reply-box').hidden = false;
    $('copy-status').textContent = '';
    $('draft-btn').disabled = false;
    $('draft-btn').textContent = 'Draft reply';
  });

  $('copy-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('reply-text').textContent);
      $('copy-status').textContent = 'Copied. Paste it into WhatsApp.';
    } catch {
      $('copy-status').textContent = 'Could not copy. Select the text and copy it.';
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
