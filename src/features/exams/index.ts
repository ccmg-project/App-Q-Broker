// Public API của feature exams.
// UI / app routes chỉ import từ đây để tránh phụ thuộc cấu trúc nội bộ.

export { ExamsScreen } from './exams-screen';
export { QuizScreen } from './quiz-screen';
export { ResultScreen } from './result-screen';
export { ShareCardPreviewScreen } from './share-card-preview-screen';

export {
  EXAM_TABS,
  type ExamListCardItem,
  type ExamTab,
  examTabLabel,
  type ResumeExamCardItem,
  toApiCategory,
  toExamListCard,
  toUiCategory,
} from './types';
