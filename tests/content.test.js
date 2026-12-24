import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE, WHY, FAQS } from '../content/content.js';

test('every reason to join is bilingual', () => {
  assert.ok(WHY.length >= 4);
  for (const w of WHY) assert.ok(w.title.en && w.title.hi && w.text.en && w.text.hi);
});

test('the fee on the session card and in the fee FAQ agree', () => {
  const fee = SITE.session.fee;
  const faq = FAQS.find((f) => f.id === 'fee');
  assert.ok(fee.en && fee.hi);
  assert.ok(faq.a.en.includes(fee.en), 'English fee FAQ must mention the fee');
  assert.ok(faq.a.hi.includes(fee.hi), 'Hindi fee FAQ must mention the fee');
});

import { PLANS } from '../content/content.js';

test('the three plans carry the clinic\'s fees and are bilingual', () => {
  assert.deepEqual(PLANS.map((p) => p.fee.en), ['₹99', '₹300', '₹1200']);
  for (const p of PLANS) {
    assert.ok(p.title.hi && p.text.hi && p.points.length === 3);
    for (const x of p.points) assert.ok(x.en && x.hi);
  }
});

test('the fee FAQ states all three fees in both languages', () => {
  const faq = FAQS.find((f) => f.id === 'fee');
  for (const lang of ['en', 'hi']) for (const fee of ['₹99', '₹300', '₹1200']) assert.ok(faq.a[lang].includes(fee), `${lang} ${fee}`);
});

test('there is no QR code or Google Form any more, and the map link is the shared Google Maps link', () => {
  assert.equal(SITE.registerUrl, undefined);
  assert.match(SITE.clinic.mapsUrl, /^https:\/\/maps\.app\.goo\.gl\/[\w-]+$/);
});

test('the draft ribbon is off because Dr. Shanu approved the text', () => {
  assert.equal(SITE.approved, true);
});
