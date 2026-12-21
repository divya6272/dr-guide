import test from 'node:test';
import assert from 'node:assert/strict';
import { triage, SAFETY_REPLY } from '../lib/safety.js';

test('triage flags medical red flags in English, Hinglish and Hindi', () => {
  assert.equal(triage('I have heavy bleeding after delivery'), 'medical');
  assert.equal(triage('mujhe bukhar hai aur tanka pak gaya'), 'medical');
  assert.equal(triage('सीने में दर्द है'), 'medical');
  assert.equal(triage('there is severe pain near my scar'), 'medical');
  assert.equal(triage('bahut tez dard hai'), 'medical');
});

test('triage flags distress with a separate, supportive path', () => {
  assert.equal(triage('I want to end my life'), 'mental');
  assert.equal(triage('मुझे आत्महत्या के ख्याल आ रहे हैं'), 'mental');
});

test('triage leaves ordinary questions alone', () => {
  assert.equal(triage('When is the Sunday session?'), null);
  assert.equal(triage('DR kya hota hai'), null);
  assert.equal(triage(42), null);
});

test('every safety reply exists in both languages', () => {
  for (const kind of ['medical', 'mental']) {
    assert.ok(SAFETY_REPLY[kind].en.length > 20 && SAFETY_REPLY[kind].hi.length > 20);
  }
  assert.match(SAFETY_REPLY.mental.en, /14416/);
  assert.match(SAFETY_REPLY.medical.en, /112/);
});
