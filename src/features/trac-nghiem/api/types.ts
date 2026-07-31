/**
 * Kiểu dữ liệu nguyên bản BE trả về (ccmg-zalominiapp-service).
 * Chỉ dùng trong thư mục `api/`; phần còn lại của feature dùng type FE
 * trong `../types` sau khi đi qua `mappers.ts`.
 */

/** `ExamCategory` phía BE là enum SCREAMING_SNAKE, FE dùng slug kebab. */
export type BeExamCategory = 'CO_SO' | 'CHUYEN_MON';

export type BeExamStatus = 'active' | 'inactive' | 'outDate';

/** `GET /v1/categories/:category/exams` và `.../:examId` (ExamAdminService.mapExam). */
export type BeExam = {
  id: string;
  name: string;
  category: BeExamCategory;
  /** Thời gian làm bài, tính bằng phút. */
  time: number;
  status: BeExamStatus;
  questions: { order: number; questionId: string }[];
  questionCount: number;
  createdAt?: string;
  updatedAt?: string;
};

export type BeQuestionAnswer = {
  id: string;
  text: string;
  audioKey?: string;
  audioUrl?: string;
};

export type BeQuestionTranslation = {
  content: string;
  answers: BeQuestionAnswer[];
  explanation?: string;
  audioKey?: string;
  audioUrl?: string;
};

/** `GET /v1/questions/:id` — nội dung nằm trong map `translations` theo ngôn ngữ. */
export type BeQuestion = {
  id: string;
  correctAnswerId: string;
  category: BeExamCategory;
  topicNumber?: number | null;
  status: string;
  translations: Record<string, BeQuestionTranslation>;
};

/** `GET /v1/categories/:category/exams/random-questions`. */
export type BeRandomQuestions = {
  category: BeExamCategory;
  total: number;
  randomMode: string;
  compositionFormula: string;
  topicDistribution: Record<string, number>;
  questionIds: string[];
};

/** Body `POST /v1/exams/:examId/submit`. */
export type BeSubmitExamBody = {
  correctCount: number;
  totalQuestions: number;
  timeTakenSeconds: number;
  userAnswers: {
    questionId: string;
    chosenOption: string;
    displayOrder?: string[];
  }[];
  startedAt?: string;
  submittedAt?: string;
  questionOrder?: string[];
};

/** Kết quả `POST /v1/exams/:examId/submit`. */
export type BeSubmitExamResult = {
  examId: string;
  examName: string;
  historyId: string;
  score: number;
  isPassed: boolean;
  correctCount: number;
  totalQuestions: number;
  timeTakenSeconds: number;
};

/** Một dòng trong `GET /v1/users/me/exam-history` (ExamHistoryResponseDto). */
export type BeExamHistoryItem = {
  id: string;
  examId: string;
  examName: string;
  type: string;
  /** Điểm phần trăm 0-100 do BE chấm. */
  score: number;
  isPassed: boolean;
  totalQuestions: number;
  correctCount: number;
  timeTakenSeconds: number;
  submissionTime: string;
  examStatus: string;
};

/** Một câu trong snapshot lịch sử thi. */
export type BeHistoryDetailItem = {
  questionId: string;
  content: string;
  audioKey?: string;
  options: { key: string; text: string; isCorrect: boolean; audioKey?: string }[];
  explanation?: string | null;
  chosenOption?: string;
  isCorrect: boolean;
  isSkipped: boolean;
  displayOrder?: string[];
  questionStatus: string;
};

/** `GET /v1/exams/history/:id`. */
export type BeHistoryDetail = {
  _id: string;
  examId: string;
  examName: string;
  type: string;
  category?: BeExamCategory;
  score: number;
  totalQuestions: number;
  correctQuestions: number;
  isPassed: boolean;
  questionOrder?: string[];
  details: BeHistoryDetailItem[];
  startedAt?: string;
  submittedAt: string;
  timeTakenSeconds: number;
  examStatus: string;
};

/** `GET /v1/exams/statistics`. */
export type BeExamStatistics = {
  totalExams: number;
  averageScore: number;
  passRate: number;
};

/** Body `POST /v1/custom-exams`. */
export type BeCreateCustomExamBody = {
  name?: string;
  category: BeExamCategory;
  time?: number;
};

/**
 * Kết quả `POST /v1/custom-exams` — khác đề thường ở chỗ BE trả luôn nội dung
 * câu hỏi đã populate, nên không cần gọi thêm request nào để làm bài.
 * Lưu ý field lồng nhau: `_id` là ID câu hỏi, `questionId` là object câu hỏi.
 */
export type BeCustomExam = {
  id: string;
  name: string;
  category: BeExamCategory;
  time: number;
  status: BeExamStatus;
  questionOrder: string[];
  questions: { order: number; _id: string; questionId: BeQuestion }[];
};

/** Body `POST /v1/custom-exams/submit`. */
export type BeSubmitCustomExamBody = {
  name?: string;
  category: BeExamCategory;
  timeTakenSeconds: number;
  questionOrder: string[];
  userAnswers: {
    questionId: string;
    chosenOption?: string;
    displayOrder?: string[];
  }[];
  startedAt?: string;
};
