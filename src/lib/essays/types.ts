// Domain models + DTO cho module essays.
// Phản ánh đúng hợp đồng API của EssayController (xem service/src/modules/essays).
// Tách DTO ↔ domain để mọi field biến đổi (decode annotation, normalize id) đều có chỗ chạy rõ ràng.

/**
 * Danh mục bài luận - khớp với enum `ExamCategory` ở backend.
 * Cố tình dùng string literal thay vì enum TS để serialize qua axios dễ,
 * đồng thời giữ nguyên chữ hoa vì server đang dùng Mongoose `String` enum.
 */
export const ExamCategory = {
  CO_SO: 'CO_SO',
  CHUYEN_MON: 'CHUYEN_MON',
} as const;

export type ExamCategoryValue = (typeof ExamCategory)[keyof typeof ExamCategory];

export const EXAM_CATEGORIES = Object.values(ExamCategory);

/**
 * Domain model dùng trong UI sau khi đã unwrap ApiEnvelope.
 * `id` chuẩn hoá từ virtual `id` của Mongoose (BE đã setup virtual trong schema).
 */
export type EssayAnnotation = {
  term: string;
  dictionaryId: string;
  startIndex: number;
  endIndex: number;
  field: string;
  optionIndex?: number | null;
};

export type EssayEditor = {
  id: string;
  username: string;
  displayName: string;
};

export type Essay = {
  id: string;
  content: string;
  tag: string;
  category: ExamCategoryValue;
  topicNumber: number | null;
  keywords: string[];
  annotations: EssayAnnotation[];
  isVerified: boolean;
  isLawUpdating: boolean;
  isPriority: boolean;
  lastEditedBy: EssayEditor | null;
  createdAt: string;
  updatedAt: string;
};

// DTO - phản ánh đúng hợp đồng API.
export type CreateEssayDto = {
  content: string;
  tag?: string;
  category: ExamCategoryValue;
  topicNumber?: number | null;
  keywords?: string[];
  isVerified?: boolean;
  isLawUpdating?: boolean;
  isPriority?: boolean;
  annotations?: EssayAnnotation[];
};

export type UpdateEssayDto = Partial<
  Pick<
    CreateEssayDto,
    | 'content'
    | 'tag'
    | 'category'
    | 'topicNumber'
    | 'keywords'
    | 'isVerified'
    | 'isLawUpdating'
    | 'isPriority'
    | 'annotations'
  >
>;

export type GetEssaysQueryDto = {
  category?: ExamCategoryValue;
  search?: string;
};

export type EssayCategoriesResult = {
  categories: ExamCategoryValue[];
};

// API response shape - server luôn gói payload trong `data` (xem ApiResponse service).
export type ApiEnvelope<T> = { data: T };
