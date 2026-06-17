import { useQuery } from '@tanstack/react-query';

import { essayExamMockService } from '@/features/essay-exam/services/essay-exam.mock-service';

export function essayQuestionsQueryKey(search: string) {
  return ['essay-questions', search] as const;
}

export function useEssayQuestions(search: string) {
  return useQuery({
    queryFn: () => essayExamMockService.getQuestions({ search }),
    queryKey: essayQuestionsQueryKey(search),
    staleTime: 60_000,
  });
}
