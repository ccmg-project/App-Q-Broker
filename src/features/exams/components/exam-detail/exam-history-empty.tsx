import * as React from 'react';

import { Text, View } from '@/components/ui';

export function ExamHistoryEmpty() {
  return (
    <>
      <Text className="mx-4 mt-6 mb-3 text-sm font-bold text-neutral-900 dark:text-white">
        Lịch sử làm bài
      </Text>
      <View className="mx-4 items-center justify-center rounded-2xl bg-white py-10 dark:bg-neutral-800">
        <Text className="text-sm text-neutral-400">Chưa có lịch sử làm bài chi tiết.</Text>
      </View>
    </>
  );
}
