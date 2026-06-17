import type { EssaySubmission } from '@/features/essay-exam/types/essay-question.type';

import { Text, View } from '@/components/ui';

type EssaySubmissionHistoryProps = {
  submissions: EssaySubmission[];
};

function formatSubmittedAt(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Không rõ thời gian';
  }

  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: '2-digit',
  });
}

export function EssaySubmissionHistory({ submissions }: EssaySubmissionHistoryProps) {
  if (submissions.length === 0) {
    return (
      <View className="rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-500 dark:text-neutral-400">
          Chưa có bài nộp nào cho câu hỏi này.
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-2">
      {submissions.slice(0, 3).map(submission => (
        <View
          key={submission.id}
          className="rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800"
        >
          <View className="flex-row items-center justify-between gap-3">
            <Text className="flex-1 text-sm font-semibold text-neutral-900 dark:text-white">
              {formatSubmittedAt(submission.submittedAt)}
            </Text>
            <Text className="text-sm font-bold text-[#2E3C4B] dark:text-neutral-100">
              {submission.feedback.score}
              /100
            </Text>
          </View>
          <Text
            className="mt-2 text-sm/5 text-neutral-600 dark:text-neutral-300"
            numberOfLines={2}
          >
            {submission.content}
          </Text>
        </View>
      ))}
    </View>
  );
}
