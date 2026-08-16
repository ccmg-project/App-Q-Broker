// Public API của feature exams. UI chỉ import từ đây để tránh phụ thuộc
// vào cấu trúc nội bộ.

export { examApi, type ExamApi } from './api';

export {
  ExamError,
  ExamErrorCode,
  type ExamErrorCodeValue,
  toExamError,
} from './errors';

export { examLog } from './logger';

export {
  examQueryKeys,
  type SubmitCustomExamInput,
  type SubmitExamInput,
  toQuestionArray,
  useCompletedExamIds,
  useCreateCustomExam,
  useDeleteCustomExam,
  useExamDetail,
  useExamHistory,
  useExamHistoryByExam,
  useExamHistoryDetail,
  useExamHistoryStatistics,
  useExamsList,
  useRefreshExams,
  useSubmitCustomExam,
  useSubmitExam,
} from './queries';

export {
  type ApiEnvelope,
  type Exam,
  EXAM_CATEGORIES,
  type ExamAnswer,
  ExamCategory,
  type ExamCategoryValue,
  type ExamHistory,
  type ExamHistoryDetailData,
  type ExamHistoryDetailOption,
  type ExamHistoryDetailQuestion,
  type ExamHistoryStatistics,
  type ExamListItem,
  type ExamQuestion,
  type ExamResult,
  type ExamResultAnswer,
  type ExamSubmission,
  PASS_THRESHOLD_PERCENTAGE,
} from './types';
