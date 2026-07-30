import type {
  EssayApiCategory,
  EssayResponse,
  QuestionCategory,
  TuLuanQuestion,
  TuLuanQuestionDetail,
} from './types';

const CATEGORY_TO_API: Record<QuestionCategory, EssayApiCategory> = {
  'co-so': 'CO_SO',
  'chuyen-mon': 'CHUYEN_MON',
};

const CATEGORY_FROM_API: Record<EssayApiCategory, QuestionCategory> = {
  CO_SO: 'co-so',
  CHUYEN_MON: 'chuyen-mon',
};

export function toApiCategory(category: QuestionCategory): EssayApiCategory {
  return CATEGORY_TO_API[category];
}

export function toUiCategory(category: string): QuestionCategory | undefined {
  return CATEGORY_FROM_API[category as EssayApiCategory];
}

export function mapEssayToDetail(essay: EssayResponse): TuLuanQuestionDetail {
  return {
    id: essay.id,
    category: toUiCategory(essay.category) ?? 'co-so',
    text: essay.content,
    hints: essay.keywords ?? [],
  };
}

export function mapEssaysToQuestions(
  essays: EssayResponse[],
  category: QuestionCategory,
): TuLuanQuestion[] {
  return essays
    .filter(essay => toUiCategory(essay.category) === category)
    .map((essay, index) => ({ ...mapEssayToDetail(essay), order: index + 1 }));
}
