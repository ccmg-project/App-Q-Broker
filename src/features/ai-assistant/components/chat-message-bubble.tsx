import type { ChatMessage } from '@/features/ai-assistant/types';
import { twMerge } from 'tailwind-merge';

import { Image, Text, View } from '@/components/ui';
import botIcon from '../../../../assets/BOT_Final.png';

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
          <Image
            className="size-5"
            contentFit="contain"
            source={botIcon}
            testID="ai-button"
          />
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
