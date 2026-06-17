import { useQuery } from '@tanstack/react-query';

import { essayExamMockService } from '@/features/essay-exam/services/essay-exam.mock-service';

export function essaySubmissionsQueryKey(questionId?: string | null) {
  return ['essay-submissions', questionId ?? 'all'] as const;
}

export function useEssaySubmissions(questionId?: string | null) {
  return useQuery({
    enabled: questionId !== null,
    queryFn: () => essayExamMockService.getSubmissions(questionId ?? undefined),
    queryKey: essaySubmissionsQueryKey(questionId),
    staleTime: 15_000,
  });
}
