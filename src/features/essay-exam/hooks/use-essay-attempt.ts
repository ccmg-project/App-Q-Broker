import type { QueryClient } from '@tanstack/react-query';
import type { EssayQuestion, EssaySubmission } from '@/features/essay-exam/types/essay-question.type';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as React from 'react';

import {
  ESSAY_DRAFT_SAVE_DELAY_MS,
  MIN_ESSAY_ANSWER_LENGTH,
} from '@/features/essay-exam/constants/essay-exam.constant';
import { essaySubmissionsQueryKey } from '@/features/essay-exam/hooks/use-essay-submissions';
import { essayExamMockService } from '@/features/essay-exam/services/essay-exam.mock-service';

type SaveState = 'idle' | 'saving' | 'saved' | 'error';

type AttemptState = {
  answer: string;
  loadedQuestionId: string | null;
  saveState: SaveState;
  validationError: string | null;
  lastSubmitted: EssaySubmission | null;
};

type AttemptAction
  = | { type: 'load-draft'; questionId: string; answer: string }
    | { type: 'reset' }
    | { type: 'set-answer'; answer: string }
    | { type: 'set-save-state'; saveState: SaveState }
    | { type: 'set-validation-error'; error: string | null }
    | { type: 'submit-success'; submission: EssaySubmission };

const initialState: AttemptState = {
  answer: '',
  lastSubmitted: null,
  loadedQuestionId: null,
  saveState: 'idle',
  validationError: null,
};

function attemptReducer(state: AttemptState, action: AttemptAction): AttemptState {
  switch (action.type) {
    case 'load-draft':
      return {
        ...state,
        answer: action.answer,
        lastSubmitted: null,
        loadedQuestionId: action.questionId,
        saveState: action.answer ? 'saved' : 'idle',
        validationError: null,
      };
    case 'reset':
      return initialState;
    case 'set-answer':
      return {
        ...state,
        answer: action.answer,
        validationError: null,
      };
    case 'set-save-state':
      return { ...state, saveState: action.saveState };
    case 'set-validation-error':
      return { ...state, validationError: action.error };
    case 'submit-success':
      return {
        ...initialState,
        lastSubmitted: action.submission,
      };
  }
}

function essayDraftQueryKey(questionId?: string | null) {
  return ['essay-draft', questionId ?? 'none'] as const;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : 'Có lỗi xảy ra. Vui lòng thử lại.';
}

function useSaveDraftMutation(
  questionId: string | null,
  queryClient: QueryClient,
  dispatch: React.Dispatch<AttemptAction>,
) {
  return useMutation({
    mutationFn: (content: string) => essayExamMockService.saveDraft(questionId as string, content),
    onError: () => dispatch({ saveState: 'error', type: 'set-save-state' }),
    onMutate: () => dispatch({ saveState: 'saving', type: 'set-save-state' }),
    onSuccess: (draft) => {
      queryClient.setQueryData(essayDraftQueryKey(questionId), draft);
      dispatch({ saveState: 'saved', type: 'set-save-state' });
    },
  });
}

function useSubmitEssayMutation(
  questionId: string | null,
  queryClient: QueryClient,
  dispatch: React.Dispatch<AttemptAction>,
) {
  return useMutation({
    mutationFn: (content: string) =>
      essayExamMockService.submitEssay({
        content,
        questionId: questionId as string,
      }),
    onSuccess: (submission) => {
      dispatch({ submission, type: 'submit-success' });
      queryClient.setQueryData(essayDraftQueryKey(questionId), null);
      void queryClient.invalidateQueries({ queryKey: essaySubmissionsQueryKey(questionId) });
      void queryClient.invalidateQueries({ queryKey: essaySubmissionsQueryKey() });
    },
  });
}

function useDraftHydration({
  draftContent,
  isDraftLoading,
  enabled,
  loadedQuestionId,
  questionId,
  dispatch,
}: {
  draftContent?: string;
  isDraftLoading: boolean;
  enabled: boolean;
  loadedQuestionId: string | null;
  questionId: string | null;
  dispatch: React.Dispatch<AttemptAction>;
}) {
  React.useEffect(() => {
    if (!enabled || !questionId) {
      dispatch({ type: 'reset' });
      return;
    }

    if (loadedQuestionId === questionId || isDraftLoading) {
      return;
    }

    dispatch({
      answer: draftContent ?? '',
      questionId,
      type: 'load-draft',
    });
  }, [dispatch, draftContent, enabled, isDraftLoading, loadedQuestionId, questionId]);
}

function useDraftAutosave({
  answer,
  enabled,
  isDraftLoading,
  isSubmitPending,
  questionId,
  saveDraft,
  dispatch,
}: {
  answer: string;
  enabled: boolean;
  isDraftLoading: boolean;
  isSubmitPending: boolean;
  questionId: string | null;
  saveDraft: (content: string) => void;
  dispatch: React.Dispatch<AttemptAction>;
}) {
  React.useEffect(() => {
    if (!enabled || !questionId || isDraftLoading || isSubmitPending) {
      return;
    }

    if (!answer.trim()) {
      dispatch({ saveState: 'idle', type: 'set-save-state' });
      return;
    }

    const timeout = setTimeout(() => {
      saveDraft(answer);
    }, ESSAY_DRAFT_SAVE_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [answer, dispatch, enabled, isDraftLoading, isSubmitPending, questionId, saveDraft]);
}

export function useEssayAttempt(question: EssayQuestion | null, enabled: boolean) {
  const queryClient = useQueryClient();
  const questionId = question?.id ?? null;
  const [state, dispatch] = React.useReducer(attemptReducer, initialState);

  const draftQuery = useQuery({
    enabled: enabled && Boolean(questionId),
    queryFn: () => essayExamMockService.getDraft(questionId as string),
    queryKey: essayDraftQueryKey(questionId),
  });

  const submissionsQuery = useQuery({
    enabled: enabled && Boolean(questionId),
    queryFn: () => essayExamMockService.getSubmissions(questionId ?? undefined),
    queryKey: essaySubmissionsQueryKey(questionId),
  });

  const saveDraftMutation = useSaveDraftMutation(questionId, queryClient, dispatch);
  const submitMutation = useSubmitEssayMutation(questionId, queryClient, dispatch);

  const setAnswer = React.useCallback((answer: string) => {
    dispatch({ answer, type: 'set-answer' });
  }, []);

  const submit = React.useCallback(() => {
    const content = state.answer.trim();

    if (!questionId) {
      dispatch({ error: 'Vui lòng chọn câu hỏi trước khi nộp bài.', type: 'set-validation-error' });
      return;
    }

    if (content.length < MIN_ESSAY_ANSWER_LENGTH) {
      dispatch({
        error: `Bài làm cần tối thiểu ${MIN_ESSAY_ANSWER_LENGTH} ký tự.`,
        type: 'set-validation-error',
      });
      return;
    }

    dispatch({ error: null, type: 'set-validation-error' });
    submitMutation.mutate(content);
  }, [questionId, state.answer, submitMutation]);

  useDraftHydration({
    dispatch,
    draftContent: draftQuery.data?.content,
    enabled,
    isDraftLoading: draftQuery.isLoading,
    loadedQuestionId: state.loadedQuestionId,
    questionId,
  });
  useDraftAutosave({
    answer: state.answer,
    dispatch,
    enabled,
    isDraftLoading: draftQuery.isLoading,
    isSubmitPending: submitMutation.isPending,
    questionId,
    saveDraft: saveDraftMutation.mutate,
  });

  return {
    answer: state.answer,
    draftUpdatedAt: draftQuery.data?.updatedAt ?? null,
    isDraftLoading: draftQuery.isLoading,
    isSubmitPending: submitMutation.isPending,
    latestSubmission: state.lastSubmitted ?? submissionsQuery.data?.[0] ?? null,
    saveState: state.saveState,
    setAnswer,
    submit,
    submitError: submitMutation.error ? getErrorMessage(submitMutation.error) : null,
    submissions: submissionsQuery.data ?? [],
    validationError: state.validationError,
  };
}
