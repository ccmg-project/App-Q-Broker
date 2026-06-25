import type { TuLuanQuestion } from '../types';
import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui';

import { CategoryBadge } from './category-badge';

type QuestionDetailCardProps = {
  question: TuLuanQuestion;
};

export function QuestionDetailCard({ question }: QuestionDetailCardProps) {
  return (
    <View className="rounded-2xl bg-white p-5 shadow-sm dark:bg-neutral-800">
      {/* Badge */}
      <View className="mb-4 flex-row">
        <CategoryBadge category={question.category} />
      </View>

      {/* Question text */}
      <Text
        className="text-lg/8 font-medium text-neutral-800 dark:text-neutral-100"
        selectable
      >
        {question.text}
      </Text>
    </View>
  );
}
