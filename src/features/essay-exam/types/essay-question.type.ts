export type EssayDifficulty = 'easy' | 'medium' | 'hard';

export type EssayQuestionCategory
  = | 'architecture'
    | 'backend'
    | 'frontend'
    | 'react-native'
    | 'react-query'
    | 'security'
    | 'testing'
    | 'typescript'
    | 'ui-ux';

export type EssayRubricCriterion = {
  id: string;
  title: string;
  description: string;
  maxScore: number;
};

export type EssayQuestion = {
  id: string;
  title: string;
  prompt: string;
  sampleAnswer: string;
  category: EssayQuestionCategory;
  difficulty: EssayDifficulty;
  estimatedMinutes: number;
  keywords: string[];
  rubric: EssayRubricCriterion[];
};

export type EssayDraft = {
  questionId: string;
  content: string;
  updatedAt: string;
};

export type EssayFeedbackLevel = 'excellent' | 'good' | 'needs-work';

export type EssayFeedbackCriterion = {
  criterionId: string;
  title: string;
  score: number;
  maxScore: number;
  note: string;
};

export type EssayFeedback = {
  score: number;
  level: EssayFeedbackLevel;
  summary: string;
  strengths: string[];
  improvements: string[];
  criteria: EssayFeedbackCriterion[];
};

export type EssaySubmission = {
  id: string;
  questionId: string;
  content: string;
  submittedAt: string;
  feedback: EssayFeedback;
};

export type EssaySubmitInput = {
  questionId: string;
  content: string;
};
