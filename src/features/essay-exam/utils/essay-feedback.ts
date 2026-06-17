import type {
  EssayFeedback,
  EssayFeedbackCriterion,
  EssayFeedbackLevel,
  EssayQuestion,
} from '@/features/essay-exam/types/essay-question.type';

const SENTENCE_SPLIT_REGEX = /[.!?。！？\n]/;

type ScoreContext = {
  baseScore: number;
  keywordRatio: number;
  structureRatio: number;
};

function normalizeText(value: string) {
  return value.toLocaleLowerCase('vi-VN');
}

function countSentences(content: string) {
  return content.split(SENTENCE_SPLIT_REGEX).filter(sentence => sentence.trim().length > 12).length;
}

function getLevel(score: number): EssayFeedbackLevel {
  if (score >= 82) {
    return 'excellent';
  }

  if (score >= 58) {
    return 'good';
  }

  return 'needs-work';
}

function scoreCriterion(
  criterion: EssayQuestion['rubric'][number],
  context: ScoreContext,
): EssayFeedbackCriterion {
  const { baseScore, keywordRatio, structureRatio } = context;
  const weightedScore = criterion.id === 'coverage'
    ? baseScore * 0.6 + keywordRatio * 0.4
    : criterion.id === 'structure'
      ? baseScore * 0.45 + structureRatio * 0.55
      : baseScore * 0.7 + keywordRatio * 0.3;

  const score = Math.max(1, Math.round(weightedScore * criterion.maxScore));

  return {
    criterionId: criterion.id,
    maxScore: criterion.maxScore,
    note: score >= criterion.maxScore * 0.75
      ? 'Đạt tốt tiêu chí này.'
      : 'Cần bổ sung thêm ví dụ hoặc lập luận cụ thể.',
    score,
    title: criterion.title,
  };
}

export function createMockEssayFeedback(question: EssayQuestion, content: string): EssayFeedback {
  const answer = content.trim();
  const normalizedAnswer = normalizeText(answer);
  const matchedKeywords = question.keywords.filter(keyword =>
    normalizedAnswer.includes(normalizeText(keyword)),
  );
  const keywordRatio = question.keywords.length > 0
    ? matchedKeywords.length / question.keywords.length
    : 0;
  const lengthRatio = Math.min(answer.length / 900, 1);
  const structureRatio = Math.min(countSentences(answer) / 5, 1);
  const totalRatio = lengthRatio * 0.35 + keywordRatio * 0.4 + structureRatio * 0.25;
  const score = Math.max(35, Math.min(96, Math.round(totalRatio * 100)));
  const level = getLevel(score);

  return {
    criteria: question.rubric.map(criterion =>
      scoreCriterion(criterion, {
        baseScore: totalRatio,
        keywordRatio,
        structureRatio,
      }),
    ),
    improvements: matchedKeywords.length < question.keywords.length
      ? [
          `Bổ sung thêm các ý: ${question.keywords
            .filter(keyword => !matchedKeywords.includes(keyword))
            .slice(0, 3)
            .join(', ')}.`,
          'Tách bài thành các đoạn rõ hơn để người chấm dễ theo dõi mạch lập luận.',
        ]
      : [
          'Có thể thêm ví dụ thực tế để bài viết thuyết phục hơn.',
          'Rà lại phần kết luận để chốt rõ quan điểm chính.',
        ],
    level,
    score,
    strengths: [
      answer.length > 450
        ? 'Bài làm có dung lượng đủ tốt cho một câu tự luận.'
        : 'Bài làm đã có phần trả lời trọng tâm ban đầu.',
      matchedKeywords.length > 0
        ? `Đã nhắc tới ${matchedKeywords.length} ý quan trọng của đề.`
        : 'Có thể phát triển thêm bằng cách bám sát keyword của đề.',
    ],
    summary:
      level === 'excellent'
        ? 'Bài làm có cấu trúc rõ, bao phủ tốt trọng tâm và đủ chiều sâu để dùng như một câu trả lời hoàn chỉnh.'
        : level === 'good'
          ? 'Bài làm đã đi đúng hướng, nhưng cần thêm ví dụ và một số ý then chốt để đạt mức chắc chắn hơn.'
          : 'Bài làm còn ngắn hoặc thiếu ý chính. Nên mở rộng lập luận trước khi xem đáp án mẫu.',
  };
}
