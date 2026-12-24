/** quiz.js — scoring and stage logic for the two quizzes. Pure functions. */

/** answers: { [questionId]: 'myth' | 'fact' } */
export function scoreMythFact(questions, answers) {
  const results = questions.map((q) => ({ id: q.id, answered: q.id in answers, correct: answers[q.id] === q.answer }));
  return { correct: results.filter((r) => r.correct).length, total: questions.length, results };
}

/** True for a whole number of years from 1 to 60 (as a number or typed text). */
export function isValidYears(value) {
  const n = Number(value);
  return value !== '' && value !== null && Number.isInteger(n) && n >= 1 && n <= 60;
}

const STAGES = new Set(['pregnant', 'planning', 'delivered']);
const DELIVERIES = new Set(['normal', 'csection']);
const SINCE = new Set(['lt6w', '6w6m', 'gt6m', 'years']);

/**
 * Maps the "which stage are you in" answers to a result key.
 * Returns null until the answers are complete and valid.
 * `years` is only used (and must be a whole number from 1 to 60) when `since` is 'years'.
 * Keys: 'pre' (pregnant or planning), 'recent' (delivered under 6 weeks ago), 'post'.
 */
export function recommendStage({ stage, delivery, since, years } = {}) {
  if (!STAGES.has(stage)) return null;
  if (stage !== 'delivered') return { key: 'pre', delivery: null, since: null };
  if (!DELIVERIES.has(delivery) || !SINCE.has(since)) return null;
  let yearsValue = null;
  if (since === 'years') {
    if (!isValidYears(years)) return null;
    yearsValue = Number(years);
  }
  return { key: since === 'lt6w' ? 'recent' : 'post', delivery, since, years: yearsValue };
}
