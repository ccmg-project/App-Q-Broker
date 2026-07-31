import type {
  Exam,
  ExamCategory,
  ExamHistory,
  ExamResult,
  Question,
  ReviewQuestion,
} from '../types';
import type {
  BeCustomExam,
  BeExam,
  BeExamCategory,
  BeExamHistoryItem,
  BeHistoryDetail,
  BeHistoryDetailItem,
  BeQuestion,
  BeQuestionTranslation,
} from './types';

const CATEGORY_TO_BE: Record<ExamCategory, BeExamCategory> = {
  'co-so': 'CO_SO',
  'chuyen-mon': 'CHUYEN_MON',
};

const CATEGORY_TO_FE: Record<BeExamCategory, ExamCategory> = {
  CO_SO: 'co-so',
  CHUYEN_MON: 'chuyen-mon',
};

export function toBeCategory(category: ExamCategory): BeExamCategory {
  return CATEGORY_TO_BE[category];
}

export function toFeCategory(category: BeExamCategory): ExamCategory {
  return CATEGORY_TO_FE[category] ?? 'co-so';
}

/**
 * BE không lưu ảnh minh hoạ cho bộ đề nên FE sinh ảnh ổn định theo ID,
 * giữ nguyên giao diện đang có.
 */
function examImage(examId: string): string {
  return `https://picsum.photos/seed/exam-${examId}/600/300`;
}

/**
 * BE không có khái niệm "đã làm / chưa làm" ở cấp bộ đề — trạng thái này được
 * suy ra từ lịch sử thi của chính người dùng.
 */
export function mapExam(
  exam: BeExam,
  index: number,
  completedExamIds?: Set<string>,
): Exam {
  const questionIds = [...exam.questions]
    .sort((a, b) => a.order - b.order)
    .map(item => item.questionId);

  return {
    id: exam.id,
    order: index + 1,
    title: exam.name,
    questionCount: exam.questionCount || questionIds.length,
    durationMinutes: exam.time,
    category: toFeCategory(exam.category),
    status: completedExamIds?.has(exam.id) ? 'da-lam' : 'chua-lam',
    image: examImage(exam.id),
    questionIds,
  };
}

export function mapExams(
  exams: BeExam[],
  completedExamIds?: Set<string>,
): Exam[] {
  return exams.map((exam, index) => mapExam(exam, index, completedExamIds));
}

/**
 * Chọn bản dịch theo ngôn ngữ đang dùng, fallback sang tiếng Việt rồi sang
 * bản dịch đầu tiên có sẵn để câu hỏi không bao giờ rỗng.
 */
function resolveTranslation(
  question: BeQuestion,
  lang: string,
): BeQuestionTranslation | undefined {
  const translations = question.translations ?? {};
  return (
    translations[lang]
    ?? translations.vi
    ?? Object.values(translations)[0]
  );
}

type MapQuestionContext = {
  examId: string;
  /** Vị trí câu hỏi trong đề, dùng để đánh số hiển thị. */
  index: number;
  lang?: string;
};

export function mapQuestion(
  question: BeQuestion,
  { examId, index, lang = 'vi' }: MapQuestionContext,
): Question {
  const translation = resolveTranslation(question, lang);

  return {
    id: question.id,
    examId,
    index: index + 1,
    text: translation?.content ?? '',
    options: (translation?.answers ?? []).map(answer => ({
      key: answer.id,
      text: answer.text,
    })),
    correctKey: question.correctAnswerId,
    explanation: translation?.explanation || undefined,
  };
}

export function mapCustomExam(customExam: BeCustomExam): {
  exam: Exam;
  questions: Question[];
} {
  const ordered = [...customExam.questions].sort((a, b) => a.order - b.order);

  return {
    exam: {
      id: customExam.id,
      order: 1,
      title: customExam.name,
      questionCount: ordered.length,
      durationMinutes: customExam.time,
      category: toFeCategory(customExam.category),
      status: 'chua-lam',
      image: examImage(customExam.id),
      questionIds: customExam.questionOrder,
    },
    questions: ordered.map((item, index) =>
      mapQuestion(item.questionId, { examId: customExam.id, index }),
    ),
  };
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
}

export function mapExamHistory(item: BeExamHistoryItem): ExamHistory {
  return {
    id: item.id,
    examId: item.examId,
    examName: item.examName,
    date: formatDate(item.submissionTime),
    score: item.correctCount,
    totalQuestions: item.totalQuestions,
    percentage: item.score,
    isPassed: item.isPassed,
    durationSeconds: item.timeTakenSeconds,
  };
}

/**
 * Dựng lại câu hỏi từ snapshot BE lưu lúc chấm điểm, nhờ vậy màn xem lại luôn
 * hiển thị đúng nội dung tại thời điểm nộp bài kể cả khi câu hỏi đã bị sửa/xoá.
 */
function mapReviewQuestion(
  item: BeHistoryDetailItem,
  examId: string,
  index: number,
): ReviewQuestion {
  const correctOption = item.options.find(option => option.isCorrect);

  return {
    question: {
      id: item.questionId,
      examId,
      index: index + 1,
      text: item.content,
      options: item.options.map(option => ({
        key: option.key,
        text: option.text,
      })),
      correctKey: correctOption?.key ?? '',
      explanation: item.explanation || undefined,
    },
    chosenKey: item.chosenOption || undefined,
    isCorrect: item.isCorrect,
    isSkipped: item.isSkipped,
  };
}

export function mapExamResult(detail: BeHistoryDetail): ExamResult {
  return {
    historyId: detail._id,
    examId: detail.examId,
    examName: detail.examName,
    score: detail.correctQuestions,
    totalQuestions: detail.totalQuestions,
    percentage: detail.score,
    isPassed: detail.isPassed,
    durationSeconds: detail.timeTakenSeconds,
    submittedAt: detail.submittedAt,
    // ExamHistoryType.CUSTOM = 'custom' phía BE.
    isCustom: detail.type?.toLowerCase() === 'custom',
    questions: detail.details.map((item, index) =>
      mapReviewQuestion(item, detail.examId, index),
    ),
  };
}
