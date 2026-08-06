// Domain models cho feature topics.
// Phản ánh đúng hợp đồng API của TopicController (xem service/src/modules/topics).

/**
 * Danh mục chuyên đề - khớp với enum TopicCategory ở backend.
 * Giữ nguyên chữ hoa vì server đang dùng `String` enum với values viết hoa.
 */
export const TopicCategory = {
  CO_SO: 'CO_SO',
  CHUYEN_MON: 'CHUYEN_MON',
  KY_NANG: 'KY_NANG',
} as const;

export type TopicCategoryValue = (typeof TopicCategory)[keyof typeof TopicCategory];

export const TOPIC_CATEGORIES = Object.values(TopicCategory);

/**
 * Domain model dùng trong UI sau khi đã unwrap ApiResponse.
 * - `id` chuẩn hoá từ BE (`TopicService.mapTopic`).
 * - `topicName`/`description` được BE resolve theo locale fallback vi.
 * - `translations` giữ nguyên để UI có thể localize thêm khi cần.
 */
export type Topic = {
  id: string;
  topicNumber: number;
  category: TopicCategoryValue;
  imageUrl: string;
  topicName: string;
  description: string;
  translations: Record<string, TopicTranslation>;
  createdAt?: string;
  updatedAt?: string;
};

export type TopicTranslation = {
  topicName: string;
  description: string;
};

// Query DTO phản ánh đúng TopicQueryRequestDto ở backend.
export type QueryTopicDto = {
  search?: string;
  topicNumber?: number;
  category?: TopicCategoryValue;
  page?: number;
  limit?: number;
  sortBy?: 'topicNumber' | 'createdAt' | 'updatedAt' | 'topicName' | 'category';
  sortOrder?: 'asc' | 'desc';
};

/**
 * Response shape của endpoint `GET /v1/topics`:
 * { data: Topic[], total, page, limit, totalPages, appliedFilters }
 * Tách `topics` ra để UI dễ consume, vẫn giữ envelope `ApiResponseShape` chung.
 */
export type TopicListResult = {
  topics: Topic[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ContentBlock
  = | { type: 'paragraph'; text: string; indent?: boolean }
    | { type: 'note'; text: string }
    | { type: 'list'; items: string[] }
    | { type: 'ordered-list'; items: string[]; startIndex?: number }
    | {
      type: 'alpha-list';
      items: string[];
      startIndex?: number;
      startAlpha?: string;
    }
    | { type: 'image'; url: string; caption?: string };

export type SubSection = {
  id: string; // e.g. "1.1"
  title: string;
  content: ContentBlock[];
};

export type CourseSection = {
  id: number;
  title: string;
  label?: string; // e.g. "Chương I", "A", "B"
  content?: ContentBlock[];
  subsections: SubSection[];
};

export type CourseContent = {
  courseIndex: number; // matches index in mockCourses[]
  conclusion?: string;
  sections: CourseSection[];
};

// API response shape - server luôn gói payload trong `data` (xem ApiResponse service).
export type ApiEnvelope<T> = { data: T };
