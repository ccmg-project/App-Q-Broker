// Unit test cho mapping function trong `src/lib/exams/api.ts`.
// Test cả schema mới (translations[lang]) và schema cũ (options/content ở root).
//
//   cd /d/qbroker/app
//   node_modules/.bin/jest src/lib/exams/api.test.ts

const mockClient = {
  get: jest.fn(),
  post: jest.fn(),
  delete: jest.fn(),
};

jest.mock('@/lib/auth/client', () => ({
  getAuthHttpClient: () => mockClient,
}));

// eslint-disable-next-line import/first
import { examApi } from './api';

const NEW_SCHEMA_RESPONSE = {
  data: {
    data: {
      id: '68a1234567890abcdef12345',
      name: 'Bài thi tạo lúc 14:30',
      category: 'CO_SO',
      time: 120,
      questions: [
        {
          order: 1,
          _id: '69f5f86c93631d76dc565d6b',
          questionId: {
            _id: '69f5f86c93631d76dc565d6b',
            correctAnswerId: 'B',
            translations: {
              vi: {
                content: 'Môi giới bất động sản là gì?',
                answers: [
                  { id: 'A', text: 'Người môi giới', audioKey: 'audio-a', audioPresignedUrl: 'https://signed/A' },
                  { id: 'B', text: 'Tổ chức môi giới', audioKey: 'audio-b', audioPresignedUrl: 'https://signed/B' },
                  { id: 'C', text: 'Cá nhân hành nghề', audioKey: '' },
                  { id: 'D', text: 'Doanh nghiệp', audioKey: '' },
                ],
                explanation: 'Theo Luật BĐS 2023',
                audioKey: 'audio-q-1',
                audioPresignedUrl: 'https://signed/audio-q-1',
              },
            },
          },
        },
      ],
    },
  },
};

const LEGACY_SCHEMA_RESPONSE = {
  data: {
    data: {
      id: 'legacy-exam',
      name: 'Đề cũ',
      category: 'CO_SO',
      time: 90,
      questions: [
        {
          order: 1,
          _id: 'q-1',
          questionId: {
            _id: 'q-1',
            content: 'Câu hỏi cũ',
            options: [
              { key: 'A', text: 'Đáp án A', isCorrect: false },
              { key: 'B', text: 'Đáp án B', isCorrect: true },
              { key: 'C', text: 'Đáp án C', isCorrect: false },
              { key: 'D', text: 'Đáp án D', isCorrect: false },
            ],
            explanation: 'Giải thích',
            audioKey: '',
            audioPresignedUrl: '',
          },
        },
      ],
    },
  },
};

const CUSTOM_EXAM_RESPONSE = {
  data: {
    data: {
      id: 'custom-exam-1',
      name: 'Ôn tập Cơ Sở số 4',
      category: 'CO_SO',
      time: 120,
      status: 'active',
      questionOrder: ['69f5f86c93631d76dc565d6b'],
      questions: [
        {
          order: 1,
          _id: '69f5f86c93631d76dc565d6b',
          questionId: {
            _id: '69f5f86c93631d76dc565d6b',
            correctAnswerId: 'B',
            translations: {
              vi: {
                content: 'Môi giới bất động sản là gì?',
                answers: [
                  { id: 'A', text: 'Người môi giới', audioKey: 'audio-a', audioPresignedUrl: 'https://signed/A' },
                  { id: 'B', text: 'Tổ chức môi giới', audioKey: 'audio-b', audioPresignedUrl: 'https://signed/B' },
                  { id: 'C', text: 'Cá nhân hành nghề', audioKey: '' },
                  { id: 'D', text: 'Doanh nghiệp', audioKey: '' },
                ],
                explanation: 'Theo Luật BĐS 2023',
                audioKey: 'audio-q-1',
                audioPresignedUrl: 'https://signed/audio-q-1',
              },
            },
          },
        },
      ],
    },
  },
};

describe('examApi.getDetail', () => {
  beforeEach(() => {
    mockClient.get.mockReset();
  });

  it('maps new schema (translations[lang]) correctly', async () => {
    mockClient.get.mockResolvedValueOnce(NEW_SCHEMA_RESPONSE);
    const exam = await examApi.getDetail('68a1234567890abcdef12345', {
      courseId: 'custom-exam',
    });
    expect(exam).not.toBeNull();
    expect(exam!.id).toBe('68a1234567890abcdef12345');
    expect(exam!.name).toBe('Bài thi tạo lúc 14:30');
    expect(exam!.durationSeconds).toBe(120 * 60);
    expect(Object.keys(exam!.questions)).toHaveLength(1);

    const q = exam!.questions['69f5f86c93631d76dc565d6b'];
    expect(q.id).toBe('69f5f86c93631d76dc565d6b');
    expect(q.content).toBe('Môi giới bất động sản là gì?');
    expect(q.answers.A).toBe('Người môi giới');
    expect(q.answers.B).toBe('Tổ chức môi giới');
    expect(q.correctIndex).toBe('B');
    expect(q.explanation).toBe('Theo Luật BĐS 2023');
    expect(q.optionAudioKeys).toEqual({ A: 'audio-a', B: 'audio-b' });
    expect(q.optionAudioUrls).toEqual({
      A: 'https://signed/A',
      B: 'https://signed/B',
    });
    expect(q.audioPresignedUrl).toBe('https://signed/audio-q-1');
    expect(q.audioKey).toBe('audio-q-1');
    expect(q.displayOrder).toHaveLength(4);
    expect(q.order).toBe(1);
  });

  it('maps legacy schema (options/content at root) for backward compatibility', async () => {
    mockClient.get.mockResolvedValueOnce(LEGACY_SCHEMA_RESPONSE);
    const exam = await examApi.getDetail('legacy-exam', {
      courseId: 'course1',
    });
    expect(exam).not.toBeNull();
    const q = exam!.questions['q-1'];
    expect(q.content).toBe('Câu hỏi cũ');
    expect(q.answers.A).toBe('Đáp án A');
    expect(q.correctIndex).toBe('B');
    expect(q.explanation).toBe('Giải thích');
  });

  it('falls back to isCorrect flag when correctAnswerId is missing', async () => {
    mockClient.get.mockResolvedValueOnce({
      data: {
        data: {
          id: 'no-correct-id',
          name: 'Đề không có correctAnswerId',
          category: 'CO_SO',
          time: 60,
          questions: [
            {
              order: 1,
              _id: 'q-no-id',
              questionId: {
                _id: 'q-no-id',
                translations: {
                  vi: {
                    content: 'Q?',
                    answers: [
                      { id: 'A', text: 'A', audioKey: '', isCorrect: false },
                      { id: 'B', text: 'B', audioKey: '', isCorrect: true },
                      { id: 'C', text: 'C', audioKey: '', isCorrect: false },
                      { id: 'D', text: 'D', audioKey: '', isCorrect: false },
                    ],
                    explanation: '',
                    audioKey: '',
                    audioPresignedUrl: '',
                  },
                },
              },
            },
          ],
        },
      },
    });
    const exam = await examApi.getDetail('no-correct-id', {
      courseId: 'default',
    });
    const q = exam!.questions['q-no-id'];
    expect(q.correctIndex).toBe('B');
  });
});

describe('examApi.createCustomExam', () => {
  beforeEach(() => {
    mockClient.post.mockReset();
  });

  it('parses questions from custom exam response', async () => {
    mockClient.post.mockResolvedValueOnce(CUSTOM_EXAM_RESPONSE);
    const exam = await examApi.createCustomExam({
      category: 'CO_SO',
      name: 'Ôn tập Cơ Sở số 4',
    });
    expect(exam.id).toBe('custom-exam-1');
    expect(exam.name).toBe('Ôn tập Cơ Sở số 4');
    expect(exam.durationSeconds).toBe(120 * 60);
    expect(Object.keys(exam.questions)).toHaveLength(1);
    const q = exam.questions['69f5f86c93631d76dc565d6b'];
    expect(q.content).toBe('Môi giới bất động sản là gì?');
    expect(q.correctIndex).toBe('B');
    expect(q.answers.B).toBe('Tổ chức môi giới');
  });
});
