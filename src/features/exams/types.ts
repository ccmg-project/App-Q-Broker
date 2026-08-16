// Feature-local types cho màn Trắc nghiệm.
// Tách bạch với `@/lib/exams` để UI dùng enum kebab-case thân thiện
// (co-so/chuyen-mon) trong khi domain model phía backend dùng CO_SO/CHUYEN_MON.

import type { ExamCategoryValue, ExamListItem } from '@/lib/exams';

/**
 * UI category alias - dùng kebab-case cho dễ đọc trong tab/UI text.
 * Map sang ExamCategoryValue (UPPER_SNAKE) của backend khi gọi API.
 */
export type ExamTab = 'co-so' | 'chuyen-mon';

export const EXAM_TABS: ExamTab[] = ['co-so', 'chuyen-mon'];

/**
 * Adapter: UI category → API category.
 * Giữ về một hằng số để BE đổi enum thì chỉ sửa một chỗ.
 */
export function toApiCategory(tab: ExamTab): ExamCategoryValue {
  return tab === 'co-so' ? 'CO_SO' : 'CHUYEN_MON';
}

export function toUiCategory(category: ExamCategoryValue): ExamTab {
  return category === 'CO_SO' ? 'co-so' : 'chuyen-mon';
}

export function examTabLabel(tab: ExamTab): string {
  return tab === 'co-so' ? 'Cơ sở' : 'Chuyên môn';
}

/**
 * View-model cho danh sách đề thi trên UI.
 * Trường `totalQuestions`, `durationMinutes` được tính sẵn để render dễ.
 */
export type ExamListCardItem = {
  id: string;
  name: string;
  category: ExamTab;
  totalQuestions: number;
  durationMinutes: number;
};

/**
 * View-model cho ResumeExamCard - thể hiện bài làm dở.
 * `progress` 0-100.
 */
export type ResumeExamCardItem = {
  examId: string;
  examName: string;
  category: ExamTab;
  startedAt: number;
  timeLeft: number; // seconds
  totalQuestions: number;
  answeredQuestions: number;
};

/** Map domain ExamListItem → ExamListCardItem cho UI. */
export function toExamListCard(item: ExamListItem): ExamListCardItem {
  return {
    id: item.id,
    name: item.name,
    category: toUiCategory(item.category),
    totalQuestions: item.questionCount,
    durationMinutes: Math.max(1, Math.round(item.durationSeconds / 60)),
  };
}
