import type { ExamCategory, Question } from '../types';
import type { BeQuestion, BeRandomQuestions } from './types';

import { createQuery } from 'react-query-kit';

import { request } from '@/lib/api';
import { mapQuestion, toBeCategory } from './mappers';

/**
 * Số request câu hỏi chạy song song.
 *
 * BE hiện chưa có endpoint lấy nhiều câu hỏi theo danh sách ID: bộ đề chỉ trả
 * về `questionId`, còn `GET /v1/questions` chỉ lọc theo category/topic/keyword
 * với `limit` tối đa 100. Vì vậy phải gọi `GET /v1/questions/:id` cho từng câu
 * và chia lô để không bắn 40-50 request cùng lúc.
 *
 * TODO(BE): bổ sung filter `ids` cho `GET /v1/questions` (hoặc populate câu hỏi
 * trong `GET /v1/categories/:category/exams/:examId`) rồi thay `fetchQuestionsByIds`
 * bằng một request duy nhất.
 */
const QUESTION_FETCH_CONCURRENCY = 6;

async function fetchQuestionsByIds(
  questionIds: string[],
  lang: string,
): Promise<BeQuestion[]> {
  const questions: BeQuestion[] = [];

  for (let index = 0; index < questionIds.length; index += QUESTION_FETCH_CONCURRENCY) {
    const batch = questionIds.slice(index, index + QUESTION_FETCH_CONCURRENCY);
    const loaded = await Promise.all(
      batch.map(questionId =>
        request<BeQuestion>({
          url: `/v1/questions/${questionId}`,
          method: 'GET',
          params: { lang },
        }),
      ),
    );
    questions.push(...loaded);
  }

  return questions;
}

type ExamQuestionsVariables = {
  examId: string;
  questionIds: string[];
  lang?: string;
};

/** Nội dung câu hỏi của một bộ đề, giữ đúng thứ tự `questionIds` truyền vào. */
export const useExamQuestions = createQuery<
  Question[],
  ExamQuestionsVariables,
  Error
>({
  queryKey: ['exam-questions'],
  fetcher: async ({ examId, questionIds, lang = 'vi' }) => {
    if (questionIds.length === 0) {
      return [];
    }
    const questions = await fetchQuestionsByIds(questionIds, lang);
    return questions.map((question, index) =>
      mapQuestion(question, { examId, index, lang }),
    );
  },
});

/**
 * `GET /v1/categories/:category/exams/random-questions` — BE bốc câu hỏi theo
 * công thức phân bổ chuyên đề và chỉ trả về danh sách ID.
 */
export const useRandomQuestionIds = createQuery<
  BeRandomQuestions,
  { category: ExamCategory },
  Error
>({
  queryKey: ['random-question-ids'],
  fetcher: ({ category }) =>
    request<BeRandomQuestions>({
      url: `/v1/categories/${toBeCategory(category)}/exams/random-questions`,
      method: 'GET',
    }),
});
