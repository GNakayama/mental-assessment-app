/**
 * Groupings and rating bands match the Friel / Triathlete’s Training Bible
 * “Mental skills inventory” table: six statements per area (1–6 each, total
 * 6–36 for that area, then 1–5 rating).
 */
export const CATEGORY_TITLES = [
  'Motivation',
  'Confidence',
  'Thought habits',
  'Focus',
  'Visualization',
] as const;

/** Per category: zero-based indices into the 30-question list (order matches table). */
export const QUESTION_INDICES_BY_CATEGORY: readonly (readonly number[])[] = [
  // Motivation: Q2,8,17,19,23,30
  [1, 7, 16, 18, 22, 29],
  // Confidence: Q1,6,11,21,26,29
  [0, 5, 10, 20, 25, 28],
  // Thought habits: Q3,5,9,24,27,28
  [2, 4, 8, 23, 26, 27],
  // Focus: Q7,13,14,16,22,25
  [6, 12, 13, 15, 21, 24],
  // Visualization: Q4,10,12,15,18,20
  [3, 9, 11, 14, 17, 19],
] as const;

const CATEGORY_BY_QUESTION_INDEX: readonly number[] = (() => {
  const map = new Array<number>(30);
  map.fill(-1, 0, 30);
  for (let c = 0; c < QUESTION_INDICES_BY_CATEGORY.length; c++) {
    for (const i of QUESTION_INDICES_BY_CATEGORY[c]) {
      if (i < 0 || i > 29 || map[i] !== -1) {
        throw new Error(`Invalid or duplicate question index: ${i}`);
      }
      map[i] = c;
    }
  }
  if (map.some((v) => v < 0)) {
    throw new Error('Not all 30 questions assigned to a category');
  }
  return map;
})();

/** Which mental-skill row (0–4) a linear question index belongs to. */
export function categoryIndexForQuestionIndex(questionIndex: number): number {
  if (questionIndex < 0 || questionIndex > 29) {
    throw new Error(`Out-of-range question index: ${questionIndex}`);
  }
  return CATEGORY_BY_QUESTION_INDEX[questionIndex];
}

export function ratingFromSubtotal(total: number): 1 | 2 | 3 | 4 | 5 {
  if (total >= 32) return 5;
  if (total >= 27) return 4;
  if (total >= 21) return 3;
  if (total >= 16) return 2;
  return 1;
}

export function sumCategory(answers: readonly (number | null)[], categoryIndex: number): number {
  const indices = QUESTION_INDICES_BY_CATEGORY[categoryIndex];
  let sum = 0;
  for (const i of indices) {
    const v = answers[i];
    if (v == null) throw new Error('Incomplete answers');
    sum += v;
  }
  return sum;
}
