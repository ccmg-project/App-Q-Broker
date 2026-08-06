// Domain models cho feature questions.
// Phản ánh đúng hợp đồng API của QuestionController (xem service/src/modules/questions).

/**
 * Đáp án trong một bản dịch - khớp với `QuestionTranslationAnswer` ở backend.
 * - `id` là ký tự viết hoa A/B/C/D... (server đã uppercase).
 * - `audioKey` là khoá S3 nếu bản dịch đó có audio riêng cho đáp án.
 * - `audioPresignedUrl` là URL ký trước do backend cấp khi gọi API practice.
 */
export type QuestionTranslationAnswer = {
  id: string;
  text: string;
  audioKey?: string;
  audioPresignedUrl?: string;
  /** Backend đánh dấu khi audioKey trỏ tới file đã xoá/không tồn tại trên S3. */
  audioMissing?: boolean;
};

/**
 * Bản dịch đa ngôn ngữ của câu hỏi - khớp với `QuestionTranslation` ở backend.
 * UI nên resolve theo ngôn ngữ hiện tại, fallback `vi`, rồi tới object đầu tiên.
 */
export type QuestionTranslation = {
  content: string;
  answers: QuestionTranslationAnswer[];
  explanation?: string;
  audioKey?: string;
  audioPresignedUrl?: string;
  audioMissing?: boolean;
};

/**
 * Domain model dùng trong UI sau khi đã unwrap ApiResponse.
 * - `id` chuẩn hoá từ BE (`QuestionService.mapQuestion`).
 * - `translations` giữ nguyên để UI có thể localize thêm khi cần.
 */
export type Question = {
  id: string;
  topicNumber: number;
  category: string;
  status: string;
  correctAnswerId: string;
  translations: Record<string, QuestionTranslation>;
  createdAt?: string;
  updatedAt?: string;
};

/**
 * Query DTO cho endpoint luyện tập `GET /v1/questions/practice/topic/:topicNumber`.
 */
export type QueryPracticeQuestionDto = {
  topicNumber: number;
  limit?: number;
  lang?: string;
};

// API response shape - server luôn gói payload trong `data` (xem ApiResponse service).
export type ApiEnvelope<T> = { data: T };
