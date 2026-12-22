import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreMythFact, recommendStage } from '../lib/quiz.js';
import { MYTH_FACT, STAGE_RESULTS } from '../content/content.js';

test('scoreMythFact counts correct answers and tracks unanswered ones', () => {
  const answers = { mf1: 'myth', mf2: 'myth', mf3: 'myth' };
  const s = scoreMythFact(MYTH_FACT, answers);
  assert.equal(s.total, 5);
  assert.equal(s.correct, 2); // mf1 and mf3 are myths; mf2 is a fact
  assert.equal(s.results.find((r) => r.id === 'mf4').answered, false);
});

test('recommendStage covers every path', () => {
  assert.deepEqual(recommendStage({ stage: 'pregnant' }), { key: 'pre', delivery: null, since: null });
  assert.equal(recommendStage({ stage: 'planning' }).key, 'pre');
  assert.equal(recommendStage({ stage: 'delivered', delivery: 'csection', since: 'lt6w' }).key, 'recent');
  assert.equal(recommendStage({ stage: 'delivered', delivery: 'normal', since: 'gt6m' }).key, 'post');
});

test('recommendStage waits for complete, valid answers', () => {
  assert.equal(recommendStage({}), null);
  assert.equal(recommendStage({ stage: 'delivered' }), null);
  assert.equal(recommendStage({ stage: 'delivered', delivery: 'normal', since: 'never' }), null);
  assert.equal(recommendStage({ stage: 'hacker' }), null);
});

test('every result key has text in both languages', () => {
  for (const key of ['pre', 'recent', 'post']) {
    assert.ok(STAGE_RESULTS[key].title.hi && STAGE_RESULTS[key].text.en);
  }
});

test('every quiz statement is bilingual with a valid answer', () => {
  for (const q of MYTH_FACT) {
    assert.ok(['myth', 'fact'].includes(q.answer));
    assert.ok(q.statement.en && q.statement.hi && q.explain.en && q.explain.hi);
  }
});
