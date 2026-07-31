export type ExamStatus = 'chua-lam' | 'da-lam';

export type ExamCategory = 'co-so' | 'chuyen-mon';

export type Exam = {
  id: string;
  order: number;
  title: string;
  questionCount: number;
  durationMinutes: number;
  category: ExamCategory;
  status: ExamStatus;
  image?: string;
  /** ID câu hỏi theo đúng thứ tự BE đã sắp trong bộ đề. */
  questionIds: string[];
};

export type AnswerOption = {
  /** BE trả về id đáp án dạng chữ in hoa ('A', 'B', ...), không cố định 4 lựa chọn. */
  key: string;
  text: string;
};

export type Question = {
  id: string;
  examId: string;
  index: number;
  text: string;
  options: AnswerOption[];
  correctKey: string;
  /** Giải thích chi tiết đáp án, BE trả theo từng bản dịch. */
  explanation?: string;
};

export type ExamHistory = {
  /** ID bản ghi lịch sử, dùng để gọi `GET /v1/exams/history/:id`. */
  id: string;
  examId: string;
  examName: string;
  date: string;
  /** Số câu trả lời đúng. */
  score: number;
  totalQuestions: number;
  /** Điểm phần trăm do BE chấm (0-100), ngưỡng đạt là 70. */
  percentage: number;
  isPassed: boolean;
  durationSeconds: number;
};

/** Một câu trong bài đã nộp, lấy từ snapshot BE lưu lúc chấm điểm. */
export type ReviewQuestion = {
  question: Question;
  chosenKey?: string;
  isCorrect: boolean;
  isSkipped: boolean;
};

/** Chi tiết một lượt thi đã nộp (`GET /v1/exams/history/:id`). */
export type ExamResult = {
  historyId: string;
  examId: string;
  examName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  isPassed: boolean;
  durationSeconds: number;
  submittedAt: string;
  /** Lượt thi từ đề tự luyện: đề đã bị BE xoá sau khi nộp nên không "làm lại" theo examId được. */
  isCustom: boolean;
  questions: ReviewQuestion[];
};

export type ExamStatistics = {
  totalExams: number;
  averageScore: number;
  passRate: number;
};
