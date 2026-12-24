import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenize, matchFaq } from '../lib/faq.js';
import { FAQS } from '../content/content.js';

test('tokenize lowercases and splits across scripts', () => {
  assert.deepEqual(tokenize('Kab hai, Mam?'), ['kab', 'hai', 'mam']);
  assert.deepEqual(tokenize('सेशन कब है'), ['सेशन', 'कब', 'है']);
  assert.deepEqual(tokenize(null), []);
});

test('matchFaq answers the real questions people send', () => {
  assert.equal(matchFaq('kab hai session', FAQS).id, 'when');
  assert.equal(matchFaq('kitne baje start hota hai', FAQS).id, 'when');
  assert.equal(matchFaq('mam paise hai ki nhi', FAQS).id, 'fee');
  assert.equal(matchFaq('how to join the webinar', FAQS).id, 'join');
  assert.equal(matchFaq('kaise add hona hai', FAQS).id, 'join');
  assert.equal(matchFaq('सेशन में क्या होता है', FAQS).id, 'what');
  assert.equal(matchFaq('is it only after c-section', FAQS).id, 'csection');
});

test('matchFaq returns null when nothing matches', () => {
  assert.equal(matchFaq('zzz qqq', FAQS), null);
  assert.equal(matchFaq('', FAQS), null);
});

test('every FAQ has both languages and keywords', () => {
  for (const f of FAQS) {
    assert.ok(f.q.en && f.q.hi && f.a.en && f.a.hi, f.id);
    assert.ok(f.keywords.length >= 3, f.id);
  }
});

test('matchFaq answers questions about the personal consultation, treatment and location', () => {
  assert.equal(matchFaq('personal consultation kitne ka hai', FAQS).id, 'personal');
  assert.equal(matchFaq('mujhe group mein nahi aana', FAQS).id, 'personal');
  assert.equal(matchFaq('treatment package kya hai', FAQS).id, 'treatment');
  assert.equal(matchFaq('clinic kahan hai', FAQS).id, 'where');
});

test('matchFaq understands appointment and booking questions', () => {
  assert.equal(matchFaq('appointment book karna hai', FAQS).id, 'join');
  assert.equal(matchFaq('how do I book', FAQS).id, 'join');
});
