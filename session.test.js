import test from 'node:test';
import assert from 'node:assert/strict';
import { nextSession } from '../lib/session.js';

const rule = { weekday: 0, startHour: 10, startMinute: 0, durationMin: 60 };
const at = (iso) => nextSession(new Date(iso), rule);

test('from a Monday the next session is the coming Sunday', () => {
  assert.deepEqual(at('2026-12-21T09:30:00+05:30'), { year: 2026, month: 12, day: 27, isToday: false, isLive: false });
});

test('on Sunday before 10:00 it is today', () => {
  const s = at('2026-12-27T08:00:00+05:30');
  assert.equal(s.day, 27);
  assert.equal(s.isToday, true);
  assert.equal(s.isLive, false);
});

test('during the session it is live, and the end time is exclusive', () => {
  assert.equal(at('2026-12-27T10:30:00+05:30').isLive, true);
  assert.equal(at('2026-12-27T10:00:00+05:30').isLive, true);
  assert.equal(at('2026-12-27T11:00:00+05:30').day, 3); // already over -> next Sunday
});

test('after the session the next one is a week later, across a year end', () => {
  assert.deepEqual(at('2026-12-27T11:30:00+05:30'), { year: 2027, month: 1, day: 3, isToday: false, isLive: false });
});

test('uses Indian time even when the server clock is in another zone', () => {
  // 2026-12-26 20:00 UTC is already Sunday 01:30 in IST
  const s = at('2026-12-26T20:00:00Z');
  assert.equal(s.day, 27);
  assert.equal(s.isToday, true);
});
