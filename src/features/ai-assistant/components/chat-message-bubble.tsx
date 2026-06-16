import type { ChatMessage } from '@/features/ai-assistant/types';
import { twMerge } from 'tailwind-merge';

import { colors, Text, View } from '@/components/ui';
import { AiRobot as AiRobotIcon } from '@/components/ui/icons';

export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  return (
    <View
      className={twMerge(
        'mb-3 max-w-[85%] flex-row items-end gap-2',
        isUser ? 'flex-row-reverse self-end' : 'self-start',
      )}
    >
      {!isUser && (
        <View className="size-7 items-center justify-center rounded-full border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
          <AiRobotIcon width={16} height={16} color={colors.neutral[500]} />
        </View>
      )}

      <View
        className={twMerge(
          'rounded-2xl px-4 py-2.5',
          isUser
            ? 'rounded-br-md bg-primary-600'
            : 'rounded-bl-md bg-neutral-100 dark:bg-neutral-800',
        )}
      >
        <Text
          className={twMerge(
            'text-[15px]/5',
            isUser ? 'text-white' : 'text-neutral-800 dark:text-neutral-100',
          )}
        >
          {message.text}
        </Text>
      </View>
    </View>
  );
}
