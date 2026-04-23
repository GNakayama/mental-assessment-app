import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { QUESTIONS } from '../data/questions';
import type { LikertValue } from '../data/likert';

type AnswersState = (LikertValue | null)[];

type AssessmentContextValue = {
  answers: AnswersState;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  setAnswer: (questionIndex: number, value: LikertValue) => void;
  reset: () => void;
  totalQuestions: number;
};

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

function emptyAnswers(): AnswersState {
  return Array.from({ length: QUESTIONS.length }, () => null);
}

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<AnswersState>(emptyAnswers);
  const [currentIndex, setCurrentIndex] = useState(0);

  const setAnswer = useCallback((questionIndex: number, value: LikertValue) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = value;
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setAnswers(emptyAnswers());
    setCurrentIndex(0);
  }, []);

  const value = useMemo(
    () => ({
      answers,
      currentIndex,
      setCurrentIndex,
      setAnswer,
      reset,
      totalQuestions: QUESTIONS.length,
    }),
    [answers, currentIndex, setAnswer, reset],
  );

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
}

export function useAssessment() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) throw new Error('useAssessment must be used within AssessmentProvider');
  return ctx;
}
