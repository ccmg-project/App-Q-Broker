import type {
  EssayDraft,
  EssaySubmission,
} from '@/features/essay-exam/types/essay-question.type';

import { getItem, removeItem, setItem } from '@/lib/storage';

const ESSAY_DRAFTS_STORAGE_KEY = 'ESSAY_EXAM_DRAFTS';
const ESSAY_SUBMISSIONS_STORAGE_KEY = 'ESSAY_EXAM_SUBMISSIONS';

type EssayDraftMap = Record<string, EssayDraft>;

function isEssayDraft(value: unknown): value is EssayDraft {
  return Boolean(
    value
    && typeof value === 'object'
    && 'questionId' in value
    && 'content' in value
    && 'updatedAt' in value,
  );
}

function safeGetItem<T>(key: string, fallback: T): T {
  try {
    return getItem<T>(key) ?? fallback;
  }
  catch {
    void removeItem(key);
    return fallback;
  }
}

export async function getEssayDraft(questionId: string): Promise<EssayDraft | null> {
  const drafts = safeGetItem<EssayDraftMap>(ESSAY_DRAFTS_STORAGE_KEY, {});
  const draft = drafts[questionId];

  return isEssayDraft(draft)
    ? draft
    : null;
}

export async function saveEssayDraft(questionId: string, content: string): Promise<EssayDraft> {
  const drafts = safeGetItem<EssayDraftMap>(ESSAY_DRAFTS_STORAGE_KEY, {});
  const draft: EssayDraft = {
    content,
    questionId,
    updatedAt: new Date().toISOString(),
  };

  await setItem(ESSAY_DRAFTS_STORAGE_KEY, {
    ...drafts,
    [questionId]: draft,
  });

  return draft;
}

export async function removeEssayDraft(questionId: string) {
  const drafts = safeGetItem<EssayDraftMap>(ESSAY_DRAFTS_STORAGE_KEY, {});
  const { [questionId]: _removed, ...nextDrafts } = drafts;

  await setItem(ESSAY_DRAFTS_STORAGE_KEY, nextDrafts);
}

export async function getEssaySubmissions(): Promise<EssaySubmission[]> {
  const submissions = safeGetItem<EssaySubmission[]>(ESSAY_SUBMISSIONS_STORAGE_KEY, []);

  return Array.isArray(submissions)
    ? submissions
    : [];
}

export async function saveEssaySubmission(submission: EssaySubmission): Promise<EssaySubmission> {
  const submissions = await getEssaySubmissions();

  await setItem(ESSAY_SUBMISSIONS_STORAGE_KEY, [submission, ...submissions]);

  return submission;
}
