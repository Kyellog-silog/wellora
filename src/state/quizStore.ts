import { create } from 'zustand';
import type { Answers } from '../data/types';
import { quizSteps } from '../data/quizSteps';

const ANSWERS_KEY = 'wellora-quiz-answers';
const INDEX_KEY = 'wellora-quiz-index';

function loadAnswers(): Answers {
  try {
    const raw = localStorage.getItem(ANSWERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadIndex(): number {
  const raw = localStorage.getItem(INDEX_KEY);
  const n = raw ? parseInt(raw, 10) : 0;
  const maxIndex = quizSteps.length - 1;
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, maxIndex);
}

interface QuizState {
  answers: Answers;
  stepIndex: number;
  setAnswer: (field: string, value: unknown) => void;
  setAnswers: (values: Answers) => void;
  next: (max: number) => void;
  back: () => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  answers: loadAnswers(),
  stepIndex: loadIndex(),

  setAnswer: (field, value) => {
    const answers = { ...get().answers, [field]: value };
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
    set({ answers });
  },

  setAnswers: (values) => {
    const answers = { ...get().answers, ...values };
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
    set({ answers });
  },

  next: (max) => {
    const stepIndex = Math.min(get().stepIndex + 1, max - 1);
    localStorage.setItem(INDEX_KEY, String(stepIndex));
    set({ stepIndex });
  },

  back: () => {
    const stepIndex = Math.max(get().stepIndex - 1, 0);
    localStorage.setItem(INDEX_KEY, String(stepIndex));
    set({ stepIndex });
  },

  reset: () => {
    localStorage.removeItem(ANSWERS_KEY);
    localStorage.removeItem(INDEX_KEY);
    set({ answers: {}, stepIndex: 0 });
  },
}));
