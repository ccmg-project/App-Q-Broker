import type { EssayFeedback } from '@/features/essay-exam/types/essay-question.type';

import { Text, View } from '@/components/ui';
import { FEEDBACK_LEVEL_LABELS } from '@/features/essay-exam/constants/essay-exam.constant';

type EssayFeedbackPanelProps = {
  feedback: EssayFeedback;
};

function getScoreColor(score: number) {
  if (score >= 82) {
    return 'text-success-700 dark:text-success-200';
  }

  if (score >= 58) {
    return 'text-warning-700 dark:text-warning-200';
  }

  return 'text-danger-700 dark:text-danger-200';
}

export function EssayFeedbackPanel({ feedback }: EssayFeedbackPanelProps) {
  const scoreClassName = getScoreColor(feedback.score);

  return (
    <View className="rounded-2xl bg-[#eef4fa] p-4 dark:bg-neutral-800">
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-xs font-semibold text-[#2E3C4B] uppercase dark:text-neutral-100">
            {FEEDBACK_LEVEL_LABELS[feedback.level]}
          </Text>
          <Text className="mt-1 text-sm/6 text-neutral-700 dark:text-neutral-200">
            {feedback.summary}
          </Text>
        </View>
        <View className="items-center rounded-2xl bg-white px-3 py-2 dark:bg-neutral-900">
          <Text className={`text-2xl font-bold ${scoreClassName}`}>
            {feedback.score}
          </Text>
          <Text className="text-[11px] text-neutral-400">/100</Text>
        </View>
      </View>

      <View className="mt-4 gap-2">
        {feedback.criteria.map(criterion => (
          <View
            key={criterion.criterionId}
            className="rounded-xl bg-white p-3 dark:bg-neutral-900"
          >
            <View className="flex-row items-center justify-between gap-3">
              <Text className="flex-1 text-sm font-semibold text-neutral-900 dark:text-white">
                {criterion.title}
              </Text>
              <Text className="text-sm font-semibold text-[#2E3C4B] dark:text-neutral-100">
                {criterion.score}
                /
                {criterion.maxScore}
              </Text>
            </View>
            <Text className="mt-1 text-xs/5 text-neutral-500 dark:text-neutral-400">
              {criterion.note}
            </Text>
          </View>
        ))}
      </View>

      <View className="mt-4 gap-3">
        <View>
          <Text className="text-sm font-semibold text-neutral-900 dark:text-white">
            Điểm mạnh
          </Text>
          {feedback.strengths.map(item => (
            <Text key={item} className="mt-1 text-sm/6 text-neutral-600 dark:text-neutral-300">
              -
              {' '}
              {item}
            </Text>
          ))}
        </View>

        <View>
          <Text className="text-sm font-semibold text-neutral-900 dark:text-white">
            Gợi ý cải thiện
          </Text>
          {feedback.improvements.map(item => (
            <Text key={item} className="mt-1 text-sm/6 text-neutral-600 dark:text-neutral-300">
              -
              {' '}
              {item}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}
