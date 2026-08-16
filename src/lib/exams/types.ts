// Domain models cho feature exams.
// Phản ánh đúng hợp đồng API của ExamController (xem service/src/modules/exams).
// Tách DTO ↔ domain để mọi field biến đổi đều có chỗ chạy rõ ràng.

/**
 * Danh mục đề thi - khớp với enum `ExamCategory` ở backend.
 * Giữ nguyên chữ hoa vì server đang dùng `String` enum.
 */
export const ExamCategory = {
  CO_SO: 'CO_SO',
  CHUYEN_MON: 'CHUYEN_MON',
} as const;

export type ExamCategoryValue = (typeof ExamCategory)[keyof typeof ExamCategory];

export const EXAM_CATEGORIES = Object.values(ExamCategory);

/**
 * Domain Question dùng trong exam - khớp với `IQuestion` ở mini-app.
 * BE trả về `displayOrder` ngẫu nhiên cho mỗi lượt - UI tôn trọng thứ tự đó.
 */
export type ExamAnswer = {
  A: string;
  B: string;
  C: string;
  D: string;
};

export type ExamQuestion = {
  id: string;
  /** Thứ tự 1-based của câu hỏi trong đề (BE trả trong `qItem.order`). Dùng để sort khi gửi questionOrder cho BE. */
  order?: number;
  content: string;
  answers: ExamAnswer;
  correctIndex: string; // "A" | "B" | "C" | "D"
  explanation?: string;
  youtubeLink?: string;
  audioKey?: string;
  audioUrl?: string;
  /** Map option key (A/B/C/D) → audio S3 key (chưa sign) để reference/debug. */
  optionAudioKeys?: Record<string, string>;
  /** Map option key (A/B/C/D) → URL presigned trên S3 để play trực tiếp. */
  optionAudioUrls?: Record<string, string>;
  audioPresignedUrl?: string;
  displayOrder?: string[];
};

/**
 * Domain Exam - đề thi (custom hoặc theo course).
 * `questions` là map id → ExamQuestion để truy cập O(1) khi luyện.
 */
export type Exam = {
  id: string;
  name: string;
  courseId: string;
  questions: Record<string, ExamQuestion>;
  durationSeconds: number;
  category?: ExamCategoryValue;
};

/**
 * Item rút gọn cho màn danh sách đề thi.
 */
export type ExamListItem = {
  id: string;
  name: string;
  courseId: string;
  questionCount: number;
  durationSeconds: number;
  isCompleted: boolean;
  category: ExamCategoryValue;
};

/**
 * Payload gửi lên BE khi nộp bài.
 */
export type ExamSubmission = {
  examId: string;
  userAnswers: Array<{
    questionId: string;
    chosenOption: string;
    displayOrder?: string[];
  }>;
  correctCount: number;
  totalQuestions: number;
  timeTakenSeconds: number;
  questionOrder?: string[];
  startedAt?: string;
  submittedAt?: string;
};

/**
 * Kết quả chấm điểm sau khi nộp bài.
 * - `score` = điểm 0-100 (BE tính).
 * - `correctCount`/`correctQuestions` đều được giữ để tương thích
 *   với các version BE khác nhau.
 */
export type ExamResultAnswer = {
  questionId: string;
  questionContent: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation?: string;
};

export type ExamResult = {
  examId: string;
  examName?: string;
  historyId?: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  correctQuestions?: number;
  correctCount?: number;
  timeTakenSeconds?: number;
  timeSpent?: number;
  answers: ExamResultAnswer[];
};

export type ExamHistoryStatistics = {
  totalExams: number;
  averageScore: number;
  passRate: number;
};

export type ExamHistory = {
  id: string;
  examId: string;
  examName: string;
  courseId: string;
  userId: string;
  result: ExamResult;
  createdAt: string;
};

/**
 * Chi tiết lịch sử một lần thi - mirror với `IExamHistoryDetailData` ở mini-app.
 */
export type ExamHistoryDetailOption = {
  key: string;
  text: string;
  isCorrect: boolean;
  audioKey?: string;
  audioPresignedUrl?: string;
};

export type ExamHistoryDetailQuestion = {
  questionId: string;
  content: string;
  options: ExamHistoryDetailOption[];
  explanation: string;
  chosenOption: string | null;
  isCorrect: boolean;
  isSkipped: boolean;
  audioKey?: string;
  audioPresignedUrl?: string;
  displayOrder?: string[];
};

export type ExamHistoryDetailData = {
  _id: string;
  examId: string;
  score: number;
  totalQuestions: number | null;
  correctQuestions: number;
  questionOrder?: string[];
  details: ExamHistoryDetailQuestion[];
};

/**
 * Ngưỡng đậu - từ mini-app: `percentage >= 70`.
 */
export const PASS_THRESHOLD_PERCENTAGE = 70;

// API response shape - server luôn gói payload trong `data`.
export type ApiEnvelope<T> = { data: T };
