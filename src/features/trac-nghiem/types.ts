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
};

export type AnswerOption = {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
};

export type Question = {
  id: string;
  examId: string;
  index: number;
  text: string;
  options: AnswerOption[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  /** Giải thích chi tiết đáp án (mock data, sau này lấy từ API) */
  explanation?: string;
};

export type ExamHistory = {
  id: string;
  examId: string;
  date: string;
  score: number;
  totalQuestions: number;
  durationSeconds: number;
  /** Đáp án người dùng đã chọn, dùng để xem lại bài làm */
  answers?: Record<string, string>;
};
