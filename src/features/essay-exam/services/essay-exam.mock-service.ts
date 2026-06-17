import type {
  EssayDraft,
  EssayQuestion,
  EssaySubmission,
  EssaySubmitInput,
} from '@/features/essay-exam/types/essay-question.type';

import { MOCK_API_DELAY_MS } from '@/features/essay-exam/constants/essay-exam.constant';
import { ESSAY_QUESTIONS } from '@/features/essay-exam/mock/essay-question.mock';
import {
  getEssayDraft,
  getEssaySubmissions,
  removeEssayDraft,
  saveEssayDraft,
  saveEssaySubmission,
} from '@/features/essay-exam/services/essay-exam.storage';
import { createMockEssayFeedback } from '@/features/essay-exam/utils/essay-feedback';
import { filterEssayQuestions } from '@/features/essay-exam/utils/essay-search';

type EssayQuestionQuery = {
  search?: string;
};

function wait(ms = MOCK_API_DELAY_MS) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function createSubmissionId(questionId: string) {
  return `${questionId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function findQuestionOrThrow(questionId: string): EssayQuestion {
  const question = ESSAY_QUESTIONS.find(item => item.id === questionId);

  if (!question) {
    throw new Error('Không tìm thấy câu hỏi tự luận.');
  }

  return question;
}

export const essayExamMockService = {
  async getDraft(questionId: string): Promise<EssayDraft | null> {
    await wait(120);
    return getEssayDraft(questionId);
  },

  async getQuestions(query: EssayQuestionQuery = {}): Promise<EssayQuestion[]> {
    await wait();
    return filterEssayQuestions(ESSAY_QUESTIONS, query.search ?? '');
  },

  async getQuestion(questionId: string): Promise<EssayQuestion> {
    await wait(120);
    return findQuestionOrThrow(questionId);
  },

  async getSubmissions(questionId?: string): Promise<EssaySubmission[]> {
    await wait(180);
    const submissions = await getEssaySubmissions();

    if (!questionId) {
      return submissions;
    }

    return submissions.filter(submission => submission.questionId === questionId);
  },

  async saveDraft(questionId: string, content: string): Promise<EssayDraft> {
    await wait(120);
    findQuestionOrThrow(questionId);
    return saveEssayDraft(questionId, content);
  },

  async submitEssay(input: EssaySubmitInput): Promise<EssaySubmission> {
    await wait(650);

    const question = findQuestionOrThrow(input.questionId);
    const content = input.content.trim();

    if (!content) {
      throw new Error('Bài làm đang trống.');
    }

    const submission: EssaySubmission = {
      content,
      feedback: createMockEssayFeedback(question, content),
      id: createSubmissionId(input.questionId),
      questionId: input.questionId,
      submittedAt: new Date().toISOString(),
    };

    await saveEssaySubmission(submission);
    await removeEssayDraft(input.questionId);

    return submission;
  },
};
