import test from 'node:test';
import assert from 'node:assert/strict';
import { handleBooking } from '../lib/booking-core.js';
import { createRateLimiter } from '../lib/rate-limit.js';
import { PLANS } from '../content/content.js';

const body = { plan: 'webinar', name: 'Asha Verma', phone: '9876543210', consent: true };
const env = { RESEND_API_KEY: 're_test', BOOKING_TO_EMAIL: 'clinic@example.com' };
const res = (status) => ({ ok: status < 300, status });
const run = (over = {}) => handleBooking({ body, ip: '1.1.1.1', env, plans: PLANS, fetchImpl: async () => res(200), ...over });

test('sends the email to the clinic and confirms delivery', async () => {
  let sent;
  const r = await run({ fetchImpl: async (url, init) => { sent = { url, init, body: JSON.parse(init.body) }; return res(200); } });
  assert.deepEqual(r, { status: 200, json: { ok: true, delivered: true } });
  assert.equal(sent.url, 'https://api.resend.com/emails');
  assert.equal(sent.init.headers.Authorization, 'Bearer re_test');
  assert.deepEqual(sent.body.to, ['clinic@example.com']);
  assert.match(sent.body.subject, /Sunday group webinar \(₹99\)/);
  assert.match(sent.body.text, /Asha Verma/);
});

test('without email settings it runs in demo mode and says so', async () => {
  let called = false;
  const r = await run({ env: {}, fetchImpl: async () => { called = true; return res(200); } });
  assert.deepEqual(r.json, { ok: true, delivered: false, reason: 'not_configured' });
  assert.equal(called, false);
});

test('invalid input gets a 400 with the failing fields, and nothing is sent', async () => {
  let called = false;
  const r = await run({ body: { ...body, phone: '12' }, fetchImpl: async () => { called = true; return res(200); } });
  assert.equal(r.status, 400);
  assert.deepEqual(r.json.errors, { phone: true });
  assert.equal(called, false);
  assert.equal((await run({ body: 'not json' })).status, 400);
  assert.equal((await run({ body: null })).status, 400);
});

test('a filled honeypot is ignored silently', async () => {
  let called = false;
  const r = await run({ body: { ...body, website: 'http://spam.example' }, fetchImpl: async () => { called = true; return res(200); } });
  assert.equal(r.json.reason, 'ignored');
  assert.equal(called, false);
});

test('provider errors and network failures give a 502 so the page can offer WhatsApp', async () => {
  assert.equal((await run({ fetchImpl: async () => res(403) })).status, 502);
  assert.equal((await run({ fetchImpl: async () => { throw new TypeError('offline'); } })).status, 502);
});

test('rate limiting allows a few requests per visitor, then answers 429', async () => {
  const limiter = createRateLimiter({ max: 2, windowMs: 1000 });
  assert.equal((await run({ limiter })).status, 200);
  assert.equal((await run({ limiter })).status, 200);
  assert.equal((await run({ limiter })).status, 429);
  assert.equal((await run({ limiter, ip: '2.2.2.2' })).status, 200);
});

test('accepts a JSON string body, as some platforms send it', async () => {
  assert.equal((await run({ body: JSON.stringify(body) })).json.delivered, true);
});
