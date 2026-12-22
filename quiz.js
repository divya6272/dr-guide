/** quiz.js — scoring and stage logic for the two quizzes. Pure functions. */

/** answers: { [questionId]: 'myth' | 'fact' } */
export function scoreMythFact(questions, answers) {
  const results = questions.map((q) => ({ id: q.id, answered: q.id in answers, correct: answers[q.id] === q.answer }));
  return { correct: results.filter((r) => r.correct).length, total: questions.length, results };
}

const STAGES = new Set(['pregnant', 'planning', 'delivered']);
const DELIVERIES = new Set(['normal', 'csection']);
const SINCE = new Set(['lt6w', '6w6m', 'gt6m']);

/**
 * Maps the "which stage are you in" answers to a result key.
 * Returns null until the answers are complete and valid.
 * Keys: 'pre' (pregnant or planning), 'recent' (delivered under 6 weeks ago), 'post'.
 */
export function recommendStage({ stage, delivery, since } = {}) {
  if (!STAGES.has(stage)) return null;
  if (stage !== 'delivered') return { key: 'pre', delivery: null, since: null };
  if (!DELIVERIES.has(delivery) || !SINCE.has(since)) return null;
  return { key: since === 'lt6w' ? 'recent' : 'post', delivery, since };
}
