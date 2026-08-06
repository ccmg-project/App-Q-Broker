// Public API của feature topics. UI chỉ import từ đây để tránh phụ thuộc
// vào cấu trúc nội bộ.

export { topicApi, type TopicsApi } from './api';

export {
  TopicError,
  TopicErrorCode,
  type TopicErrorCodeValue,
  toTopicError,
} from './errors';

export { topicLog } from './logger';

export { mockCourseContents } from './mock-data';

export {
  topicQueryKeys,
  useTopic,
  useTopics,
} from './queries';

export {
  type ApiEnvelope,
  type ContentBlock,
  type CourseContent,
  type CourseSection,
  type QueryTopicDto,
  type SubSection,
  type Topic,
  TOPIC_CATEGORIES,
  TopicCategory,
  type TopicCategoryValue,
  type TopicListResult,
  type TopicTranslation,
} from './types';
