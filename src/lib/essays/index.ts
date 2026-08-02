// Public API của feature essays. UI chỉ import từ đây để tránh phụ thuộc
// vào cấu trúc nội bộ.

export { essayApi, type EssayApi } from './api';

export {
  EssayError,
  EssayErrorCode,
  type EssayErrorCodeValue,
  toEssayError,
} from './errors';

export { essayLog } from './logger';

export {
  essayQueryKeys,
  type UpdateEssayInput,
  useCreateEssay,
  useDeleteEssay,
  useEssayCategories,
  useEssayDetail,
  useEssays,
  type UseEssaysOptions,
  useUpdateEssay,
} from './queries';

export {
  type ApiEnvelope,
  type CreateEssayDto,
  type Essay,
  type EssayAnnotation,
  type EssayCategoriesResult,
  type EssayEditor,
  EXAM_CATEGORIES,
  ExamCategory,
  type ExamCategoryValue,
  type GetEssaysQueryDto,
  type UpdateEssayDto,
} from './types';
