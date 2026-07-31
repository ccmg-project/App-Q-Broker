import * as Crypto from 'expo-crypto';

/**
 * Sinh `Idempotency-Key` cho các route BE bắt buộc phải có
 * (`POST /v1/exams/:examId/submit`, `POST /v1/custom-exams/submit`).
 *
 * Key phải được tạo MỘT lần cho mỗi lần nộp bài và dùng lại nguyên vẹn khi
 * retry, nếu không BE sẽ ghi nhận thành hai lượt thi khác nhau.
 */
export function createIdempotencyKey(prefix: string): string {
  return `${prefix}-${Crypto.randomUUID()}`;
}
