import type { ExamQuestion } from '@/lib/exams';

import * as React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { Pressable as UiPressable } from '@/components/ui';
import colors from '@/components/ui/colors';

type QuestionReviewSheetProps = {
  visible: boolean;
  onClose: () => void;
  questions: ExamQuestion[];
  /**
   * Map questionId → key đáp án user đã chọn ('' = chưa chọn).
   */
  answers: Record<string, string>;
  viewedIds: Record<string, boolean>;
  currentIndex: number;
  onSelectQuestion: (index: number) => void;
  /**
   * Chỉ hiển thị đáp án đúng/sai khi đã submit (isFinished=true).
   * Khi isFinished=false: chỉ hiển thị trạng thái theo dõi (đã trả lời/chưa trả lời).
   */
  isFinished?: boolean;
};

function getStatus(
  questionId: string,
  answers: Record<string, string>,
  viewedIds: Record<string, boolean>,
): 'not-seen' | 'seen-unanswered' | 'answered' {
  if (answers[questionId])
    return 'answered';
  if (viewedIds[questionId])
    return 'seen-unanswered';
  return 'not-seen';
}

/**
 * Bottom sheet tổng quan bài thi - cho phép user nhảy nhanh tới câu bất kỳ.
 * Mirror UX của `QuestionReviewSheet` mini-app nhưng dùng Modal native thay vì BottomSheet
 * để giảm phụ thuộc với @gorhom/bottom-sheet.
 */
export function QuestionReviewSheet({
  visible,
  onClose,
  questions,
  answers,
  viewedIds,
  currentIndex,
  onSelectQuestion,
  isFinished = false,
}: QuestionReviewSheetProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 justify-end bg-black/40"
      >
        <Pressable
          className="max-h-[80%] rounded-t-3xl bg-white pb-6 dark:bg-neutral-900"
          onPress={() => {}}
        >
          <View className="my-2 h-1 w-12 self-center rounded-lg bg-gray-400 dark:bg-gray-700" />

          <View className="flex-row items-center justify-between px-5 pb-3">
            <Text className="text-lg font-bold text-[#202244] dark:text-white">
              Tổng quan bài thi
            </Text>
            <UiPressable onPress={onClose} hitSlop={8}>
              <Text className="text-sm font-semibold text-neutral-500">Đóng</Text>
            </UiPressable>
          </View>

          <View className="flex-row flex-wrap items-center gap-2 px-5 pb-3">
            <LegendDot label="Chưa xem" border />
            <LegendDot label="Đã trả lời" color={colors.success.primary} />
            <LegendDot label="Đã xem - chưa trả lời" color="#F87171" />
          </View>

          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}
          >
            {questions.map((q, index) => {
              const status = getStatus(q.id, answers, viewedIds);
              const rowBg = {
                'not-seen': 'bg-white dark:bg-neutral-800',
                'seen-unanswered': 'bg-red-50 dark:bg-red-950',
                'answered': 'bg-green-50 dark:bg-green-950',
              }[status];
              const isCurrent = index === currentIndex;

              // Lấy displayOrder từ question, fallback về ['A', 'B', 'C', 'D']
              const displayOrder = q.displayOrder && q.displayOrder.length > 0
                ? q.displayOrder
                : ['A', 'B', 'C', 'D'];
              const labels = ['A', 'B', 'C', 'D'];

              // Lấy đáp án user đã chọn (là key thực tế như 'A', 'B', hoặc có thể là key ngẫu nhiên)
              const selectedAnswer = answers[q.id];
              const correctIndex = q.correctIndex;

              return (
                <Pressable
                  key={q.id}
                  onPress={() => onSelectQuestion(index)}
                  className={`mb-2 flex-row items-center rounded-2xl border px-3 py-3 ${rowBg} ${
                    isCurrent
                      ? 'border-[#202244]'
                      : 'border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  <Text className="w-14 text-sm font-semibold text-[#202244] dark:text-white">
                    {`Câu ${index + 1}`}
                  </Text>
                  <View className="flex-1 flex-row items-center justify-around">
                    {displayOrder.map((key, idx) => {
                      // label hiển thị: A, B, C, D theo thứ tự hiển thị
                      const label = labels[idx] || labels.at(-1);
                      const isSelected = key === selectedAnswer;
                      let bg = 'bg-neutral-200 dark:bg-neutral-700';
                      let textColor = 'text-[#202244] dark:text-white';
                      let displayText: string = label;

                      // Khi đã submit: hiển thị đáp án đúng/sai
                      if (isFinished) {
                        if (key === selectedAnswer) {
                          bg = key === correctIndex
                            ? 'bg-green-500'
                            : 'bg-red-400';
                          displayText = '✓';
                          textColor = 'text-white';
                        }
                        else if (key === correctIndex) {
                          bg = 'bg-green-500';
                          displayText = '✓';
                          textColor = 'text-white';
                        }
                      }
                      else if (isSelected) {
                        // Khi chưa submit: chỉ hiển thị đáp án đã chọn với style riêng
                        bg = 'bg-[#202244]';
                        textColor = 'text-white';
                      }

                      return (
                        <View
                          key={`${q.id}-${key}`}
                          className={`size-8 items-center justify-center rounded-full ${bg}`}
                        >
                          <Text className={`text-xs font-bold ${textColor}`}>
                            {displayText}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          <View className="px-5 pt-2">
            <UiPressable
              onPress={onClose}
              className="items-center rounded-full bg-neutral-200 py-4 dark:bg-neutral-700"
            >
              <Text className="text-sm font-bold tracking-widest text-[#202244] uppercase dark:text-white">
                Quay lại bài thi
              </Text>
            </UiPressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function LegendDot({ label, color, border }: { label: string; color?: string; border?: boolean }) {
  return (
    <View className="flex-row items-center gap-1 rounded-full border border-neutral-300 px-3 py-1 dark:border-neutral-700">
      <View
        className={`size-3 rounded-full ${border ? 'border border-neutral-400' : ''}`}
        style={!border && color ? { backgroundColor: color } : undefined}
      />
      <Text className="text-xs text-neutral-600 dark:text-neutral-300">{label}</Text>
    </View>
  );
}
