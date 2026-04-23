export const LIKERT_OPTIONS = [
  { value: 1, label: 'Never' },
  { value: 2, label: 'Rarely' },
  { value: 3, label: 'Sometimes' },
  { value: 4, label: 'Frequently' },
  { value: 5, label: 'Usually' },
  { value: 6, label: 'Always' },
] as const;

export type LikertValue = (typeof LIKERT_OPTIONS)[number]['value'];
