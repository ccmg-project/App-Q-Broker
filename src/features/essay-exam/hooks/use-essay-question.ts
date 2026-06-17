import { useQuery } from '@tanstack/react-query';

import { essayExamMockService } from '@/features/essay-exam/services/essay-exam.mock-service';

export function essayQuestionQueryKey(questionId?: string | null) {
  return ['essay-question', questionId ?? 'none'] as const;
}

export function useEssayQuestion(questionId?: string | null) {
  return useQuery({
    enabled: Boolean(questionId),
    queryFn: () => essayExamMockService.getQuestion(questionId as string),
    queryKey: essayQuestionQueryKey(questionId),
    staleTime: 60_000,
  });
}
