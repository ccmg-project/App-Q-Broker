import type { ExamHistory } from '../../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { Check, XCircle } from '@/components/ui/icons';

type ExamHistoryListProps = {
  history: ExamHistory[];
  /** Bấm vào một lượt để xem lại chi tiết bài làm */
  onPressItem: (item: ExamHistory) => void;
};

/**
 * Danh sách lịch sử làm bài của một đề: ngày làm + điểm số,
 * icon xanh nếu đạt, đỏ nếu chưa đạt. Kết quả đạt/không đạt do BE chấm
 * (ngưỡng 70% điểm), FE không tự tính lại.
 * Bấm vào một lượt sẽ mở màn chi tiết để xem lại bài làm.
 */
export function ExamHistoryList({ history, onPressItem }: ExamHistoryListProps) {
  return (
    <>
      <Text className="mx-4 mt-6 mb-3 text-sm font-bold text-neutral-900 dark:text-white">
        Lịch sử làm bài
      </Text>
      <View className="mx-4 gap-3">
        {history.map((item) => {
          const passed = item.isPassed;
          return (
            <Pressable
              key={item.id}
              onPress={() => onPressItem(item)}
              className="flex-row items-center rounded-2xl bg-white p-4 dark:bg-neutral-800"
            >
              <View
                className={`mr-4 size-11 items-center justify-center rounded-full ${passed ? 'bg-[#e6f4ea]' : 'bg-[#fdeaea]'}`}
              >
                {passed
                  ? <Check color="#2e7d32" width={22} height={22} />
                  : <XCircle color="#e53935" width={22} height={22} />}
              </View>
              <View>
                <Text className="text-sm text-neutral-400">{item.date}</Text>
                <Text className="mt-0.5 text-base font-bold text-neutral-900 dark:text-white">
                  {`Điểm : ${item.score}/${item.totalQuestions}`}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}
