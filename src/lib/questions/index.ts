// Public API của feature questions. UI chỉ import từ đây để tránh phụ thuộc
// vào cấu trúc nội bộ.

export { questionApi, type QuestionApi } from './api';

export {
  QuestionError,
  QuestionErrorCode,
  type QuestionErrorCodeValue,
  toQuestionError,
} from './errors';

export { questionLog } from './logger';

export {
  questionQueryKeys,
  usePracticeQuestionsByTopicNumber,
  useQuestionById,
} from './queries';

export {
  type ApiEnvelope,
  type QueryPracticeQuestionDto,
  type Question,
  type QuestionTranslation,
  type QuestionTranslationAnswer,
} from './types';

export {
  useQuestionAudio,
  type UseQuestionAudioOptions,
  type UseQuestionAudioResult,
} from './use-question-audio';

export {
  QUESTION_AUDIO_KEY,
  type QuestionAudioSlots,
  useQuestionAudioBoard,
  type UseQuestionAudioBoardOptions,
  type UseQuestionAudioBoardResult,
} from './use-question-audio-board';
