// Feature-local types cho màn Ôn thi tự luận.
// Tách bạch với `@/lib/essays` để UI dùng enum kebab-case thân thiện
// (co-so/chuyen-mon) trong khi domain model phía backend dùng CO_SO/CHUYEN_MON.

import type { Essay as EssayDomain, ExamCategoryValue } from '@/lib/essays';

/**
 * UI category alias - dùng kebab-case cho dễ đọc trong tab/UI text.
 * Map sang ExamCategoryValue (UPPER_SNAKE) của backend khi gọi API.
 */
export type QuestionCategory = 'co-so' | 'chuyen-mon';

export const QUESTION_CATEGORIES: QuestionCategory[] = ['co-so', 'chuyen-mon'];

/**
 * Adapter: UI category → API category.
 * Giữ về một hằng số để BE đổi enum thì chỉ sửa một chỗ.
 */
export function toApiCategory(category: QuestionCategory): ExamCategoryValue {
  return category === 'co-so' ? 'CO_SO' : 'CHUYEN_MON';
}

export function toUiCategory(category: ExamCategoryValue): QuestionCategory {
  return category === 'CO_SO' ? 'co-so' : 'chuyen-mon';
}

/**
 * Domain Essay → EssaysQuestion (view-model cho UI hiện tại).
 * Hint tạm thời lấy từ keyword đầu tiên để giữ tương thích UI cũ;
 * nếu BE tách field hint riêng thì bổ sung sau tại đây.
 */
export type EssaysQuestion = {
  id: string;
  order: number;
  category: QuestionCategory;
  text: string;
  hints: string[];
};

export function toEssaysQuestion(essay: EssayDomain, order: number): EssaysQuestion {
  return {
    id: essay.id,
    order,
    category: toUiCategory(essay.category),
    text: essay.content,
    hints: essay.keywords.length > 0 ? essay.keywords : [],
  };
}

export function toEssaysQuestions(essays: EssayDomain[]): EssaysQuestion[] {
  return essays.map((essay, index) => toEssaysQuestion(essay, index + 1));
}
