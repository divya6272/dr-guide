import test from 'node:test';
import assert from 'node:assert/strict';
import { createRateLimiter } from '../lib/rate-limit.js';

test('allows up to max requests per window, then blocks, then recovers', () => {
  let t = 0;
  const limiter = createRateLimiter({ max: 2, windowMs: 1000, now: () => t });
  assert.equal(limiter.check('a'), true);
  assert.equal(limiter.check('a'), true);
  assert.equal(limiter.check('a'), false);
  assert.equal(limiter.check('b'), true); // other visitors are unaffected
  t = 1500;
  assert.equal(limiter.check('a'), true);
});
