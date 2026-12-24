import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePhone, validateBooking, buildEmail, PLAN_IDS } from '../lib/booking.js';
import { PLANS } from '../content/content.js';

test('normalizePhone accepts common Indian formats and rejects the rest', () => {
  for (const ok of ['9479737922', '+91 94797 37922', '919479737922', '09479737922', '94797-37922']) assert.equal(normalizePhone(ok), '9479737922', ok);
  for (const bad of ['', '12345', '5479737922', '947973792', '94797379221', 'abcdefghij', null]) assert.equal(normalizePhone(bad), '', String(bad));
});

const good = { plan: 'personal', name: ' Priya  Sharma ', phone: '+91 98765 43210', when: 'Saturday morning', consent: true };

test('validateBooking cleans and accepts a good request', () => {
  const r = validateBooking(good);
  assert.deepEqual(r, { ok: true, value: { plan: 'personal', name: 'Priya Sharma', phone: '9876543210', when: 'Saturday morning' } });
});

test('the Sunday webinar ignores any preferred time', () => {
  assert.equal(validateBooking({ ...good, plan: 'webinar' }).value.when, '');
});

test('validateBooking reports exactly what is wrong', () => {
  assert.deepEqual(validateBooking({}).errors, { plan: true, name: true, phone: true, consent: true });
  assert.deepEqual(validateBooking({ ...good, plan: 'hack' }).errors, { plan: true });
  assert.deepEqual(validateBooking({ ...good, name: '<b>x</b>' }).errors, { name: true });
  assert.deepEqual(validateBooking({ ...good, phone: '1234' }).errors, { phone: true });
  assert.deepEqual(validateBooking({ ...good, consent: 'true' }).errors, { consent: true }); // must be the boolean true
});

test('control characters are stripped and long notes are cut', () => {
  const r = validateBooking({ ...good, when: `a\r\nBcc: x@y.z${'x'.repeat(300)}` });
  assert.equal(r.value.when.length, 100);
  assert.ok(!/[\r\n]/.test(r.value.when));
});

test('every plan id has a plan in the content', () => {
  assert.deepEqual([...PLAN_IDS].sort(), PLANS.map((p) => p.id).sort());
});

test('buildEmail has no personal data in the subject and everything the clinic needs in the body', () => {
  const { subject, text } = buildEmail(validateBooking(good).value, PLANS, new Date('2026-12-22T09:00:00Z'));
  assert.equal(subject, 'New booking request: Personal consultation (₹300)');
  assert.ok(!subject.includes('Priya'));
  assert.match(text, /Name: Priya Sharma/);
  assert.match(text, /Phone: \+91 9876543210/);
  assert.match(text, /Preferred day or time: Saturday morning/);
  assert.match(text, /2:30 pm IST|14:30|2:30 PM IST/i); // 09:00 UTC is 14:30 in India
});
