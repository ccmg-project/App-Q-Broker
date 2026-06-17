import type {
  EssayDifficulty,
  EssayFeedbackLevel,
  EssayQuestionCategory,
} from '@/features/essay-exam/types/essay-question.type';

export const ESSAY_EXAM_COPY = {
  title: 'Ôn thi tự luận',
  subtitle: 'Chọn đề, viết bài, lưu nháp và nhận feedback mô phỏng',
  searchPlaceholder: 'Tìm kiếm câu hỏi...',
  listTitle: 'Danh sách câu hỏi',
  listSubtitle: 'Chọn câu hỏi để bắt đầu luyện viết',
  emptyTitle: 'Không có câu hỏi phù hợp',
  emptyDescription: 'Thử tìm bằng từ khóa khác để tiếp tục ôn tập.',
  detailTitle: 'Thông tin',
  questionContentTitle: 'Nội dung câu hỏi',
  editorTitle: 'Bài làm của bạn',
  editorPlaceholder: 'Viết bài tự luận của bạn tại đây...',
  feedbackTitle: 'Feedback mô phỏng',
  historyTitle: 'Bài đã nộp gần đây',
  sampleAnswerTitle: 'Đáp án mẫu',
  submitLabel: 'Nộp bài',
  closeLabel: 'Đóng',
  retryLabel: 'Thử lại',
  loadingTitle: 'Đang tải câu hỏi...',
  errorTitle: 'Không thể tải dữ liệu ôn tập',
} as const;

export const MIN_ESSAY_ANSWER_LENGTH = 80;

export const ESSAY_DRAFT_SAVE_DELAY_MS = 700;

export const MOCK_API_DELAY_MS = 350;

export const DIFFICULTY_LABELS: Record<EssayDifficulty, string> = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
};

export const DIFFICULTY_BADGE_CLASSES: Record<
  EssayDifficulty,
  { container: string; text: string }
> = {
  easy: {
    container: 'bg-[#e4f0e9] dark:bg-[#244035]',
    text: 'text-[#36735c] dark:text-[#d8eee3]',
  },
  medium: {
    container: 'bg-[#fff3d8] dark:bg-[#4a3817]',
    text: 'text-[#8a6414] dark:text-[#ffe5a8]',
  },
  hard: {
    container: 'bg-[#ffe8e8] dark:bg-[#4a2525]',
    text: 'text-[#a54646] dark:text-[#ffd8d8]',
  },
};

export const CATEGORY_LABELS: Record<EssayQuestionCategory, string> = {
  'architecture': 'Architecture',
  'backend': 'Backend',
  'frontend': 'Frontend',
  'react-native': 'React Native',
  'react-query': 'React Query',
  'security': 'Security',
  'testing': 'Testing',
  'typescript': 'TypeScript',
  'ui-ux': 'UI/UX',
};

export const FEEDBACK_LEVEL_LABELS: Record<EssayFeedbackLevel, string> = {
  'excellent': 'Rất tốt',
  'good': 'Ổn định',
  'needs-work': 'Cần cải thiện',
};
