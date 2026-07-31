import type { ExamCategory } from '../../types';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, Modal, ScrollView } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';
import { getApiErrorMessage } from '@/lib/api';
import {
  useCreateCustomExam,
  useDeleteCustomExam,
  useRandomQuestionIds,
} from '../../api';
import { useCustomExamStore } from '../../store';

type TaoDeModalProps = {
  visible: boolean;
  category: ExamCategory;
  onClose: () => void;
};

const CATEGORY_LABEL: Record<ExamCategory, string> = {
  'co-so': 'Cơ sở',
  'chuyen-mon': 'Chuyên môn',
};

/**
 * Tạo một đề tự luyện (ngẫu nhiên) cho danh mục đang chọn.
 *
 * - Xem trước thành phần đề qua `GET .../random-questions` (số câu + phân bổ
 *   chuyên đề) trước khi tạo.
 * - Tạo đề qua `POST /custom-exams` rồi chuyển sang màn làm bài; nội dung câu
 *   hỏi đã được BE trả sẵn nên không cần tải thêm.
 * - Mỗi danh mục chỉ tồn tại một đề tự luyện; nếu BE báo trùng thì cho phép
 *   xoá đề cũ (`DELETE /custom-exams`) rồi tạo lại.
 */
export function TaoDeModal({ visible, category, onClose }: TaoDeModalProps) {
  const router = useRouter();
  const setActive = useCustomExamStore.use.setActive();

  const previewQuery = useRandomQuestionIds({
    variables: { category },
    // Chỉ bốc câu xem trước khi modal đang mở.
    enabled: visible,
  });

  const createMutation = useCreateCustomExam();
  const deleteMutation = useDeleteCustomExam();

  const [error, setError] = React.useState<string | null>(null);
  const busy = createMutation.isPending || deleteMutation.isPending;

  async function startExam() {
    setError(null);
    try {
      const { exam, questions } = await createMutation.mutateAsync({ category });
      setActive({ exam, questions, category });
      onClose();
      router.push('/trac-nghiem/lam-bai-tu-luyen');
    }
    catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  async function deleteThenRetry() {
    setError(null);
    try {
      await deleteMutation.mutateAsync({ category });
      await startExam();
    }
    catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  const totalQuestions = previewQuery.data?.total ?? 0;
  const distribution = Object.entries(previewQuery.data?.topicDistribution ?? {});

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 items-center justify-center bg-black/50 px-8"
      >
        <Pressable
          className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800"
          onPress={() => {}}
        >
          <View className="px-6 pt-6 pb-2">
            <Text className="text-center text-xl font-bold text-neutral-900 dark:text-white">
              Tạo đề ngẫu nhiên
            </Text>
            <Text className="mt-1 text-center text-sm text-neutral-500 dark:text-neutral-400">
              Danh mục
              {' '}
              {CATEGORY_LABEL[category]}
            </Text>
          </View>

          {/* Xem trước thành phần đề */}
          <View className="px-6 py-3">
            {previewQuery.isPending
              ? (
                  <View className="items-center gap-2 py-4">
                    <ActivityIndicator />
                    <Text className="text-xs text-neutral-500">Đang bốc câu hỏi…</Text>
                  </View>
                )
              : previewQuery.isError
                ? (
                    <Text className="py-2 text-center text-sm text-neutral-500">
                      {getApiErrorMessage(previewQuery.error)}
                    </Text>
                  )
                : (
                    <>
                      <View className="items-center rounded-2xl bg-[#eef4fb] py-4 dark:bg-neutral-700/40">
                        <Text className="text-3xl font-bold text-[#2E3C4B] dark:text-white">
                          {totalQuestions}
                        </Text>
                        <Text className="text-xs text-[#4a6a8a] dark:text-neutral-300">
                          câu hỏi
                        </Text>
                      </View>

                      {distribution.length > 0 && (
                        <ScrollView
                          className="mt-3 max-h-32"
                          showsVerticalScrollIndicator={false}
                        >
                          <Text className="mb-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                            Phân bổ theo chuyên đề
                          </Text>
                          {distribution.map(([topic, count]) => (
                            <View
                              key={topic}
                              className="flex-row items-center justify-between py-0.5"
                            >
                              <Text className="text-sm text-neutral-700 dark:text-neutral-200">
                                Chuyên đề
                                {' '}
                                {topic}
                              </Text>
                              <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                                {String(count)}
                                {' '}
                                câu
                              </Text>
                            </View>
                          ))}
                        </ScrollView>
                      )}
                    </>
                  )}
          </View>

          {error && (
            <View className="px-6 pb-1">
              <Text className="text-center text-sm text-red-500">{error}</Text>
              <Pressable
                onPress={deleteThenRetry}
                disabled={busy}
                className="mt-2 items-center py-1.5"
                hitSlop={8}
              >
                <Text className="text-sm font-semibold text-blue-500">
                  Xoá đề cũ & tạo lại
                </Text>
              </Pressable>
            </View>
          )}

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end gap-8 px-6 py-4">
            <Pressable onPress={onClose} disabled={busy} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Đóng
              </Text>
            </Pressable>
            <Pressable
              onPress={startExam}
              disabled={busy || previewQuery.isPending}
              hitSlop={8}
            >
              {busy
                ? <ActivityIndicator />
                : (
                    <Text className="text-base font-semibold text-blue-500">
                      Bắt đầu làm bài
                    </Text>
                  )}
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
