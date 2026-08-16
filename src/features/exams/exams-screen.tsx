import type { ExamTab } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import colors from '@/components/ui/colors';
import { CreateExamCard } from './components/create-exam-card';
import { ExamTabBar } from './components/exam-tab-bar';
import { ResumeExamCard } from './components/resume-exam-card';
import { useCustomExamFlow } from './hooks/use-custom-exam-flow';
import { examTabLabel } from './types';

/**
 * ExamsScreen
 * Màn danh sách đề thi tự luyện - mirror UX/UI của mini-app `ExamPage`.
 *
 * Luồng:
 * 1. User mở tab "Cơ sở" / "Chuyên môn".
 * 2. Có local session → hiển thị ResumeExamCard.
 * 3. Không có → CreateExamCard với input tên (không bắt buộc).
 * 4. Khi bấm "Bắt đầu":
 *    - Nếu local của tab khác đang có → mở modal conflict.
 *    - Nếu OK → tạo đề mới → push sang màn Quiz.
 */
export function ExamsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState<ExamTab>('co-so');
  const [customExamName, setCustomExamName] = React.useState('');
  const [conflictModalVisible, setConflictModalVisible] = React.useState(false);
  const [conflictTarget, setConflictTarget] = React.useState<ExamTab | null>(null);

  const flow = useCustomExamFlow();
  const { state, localExam, ensureExamForTab, createExam, clearLocalExam, refreshFromStorage } = flow;

  // Mỗi lần đổi tab → load lại local tương ứng.
  const handleTabChange = React.useCallback(
    (tab: ExamTab) => {
      setActiveTab(tab);
      setCustomExamName('');
      refreshFromStorage(tab);
    },
    [refreshFromStorage],
  );

  const handleTriggerCreate = React.useCallback(async () => {
    const result = await ensureExamForTab(activeTab);
    if (!result) {
      // Lỗi - state.error đã được set.
      return;
    }
    if (result.kind === 'conflict') {
      setConflictTarget(activeTab);
      setConflictModalVisible(true);
      return;
    }
    // resume hoặc created → đi tới Quiz.
    router.push({
      pathname: '/exams/quiz',
      params: {
        category: activeTab,
        isResume: result.kind === 'resume' ? '1' : '0',
      },
    });
  }, [activeTab, ensureExamForTab, router]);

  const handleResolveConflict = React.useCallback(async () => {
    if (!conflictTarget)
      return;
    setConflictModalVisible(false);
    // Tạo mới ở tab đang yêu cầu - hook đã dọn local cũ ở createExam.
    const created = await createExam(conflictTarget, customExamName || undefined);
    if (created) {
      router.push({
        pathname: '/exams/quiz',
        params: {
          category: conflictTarget,
          isResume: '0',
        },
      });
    }
  }, [conflictTarget, createExam, customExamName, router]);

  const handleDelete = React.useCallback(async () => {
    await clearLocalExam(activeTab);
  }, [activeTab, clearLocalExam]);

  const isActionLoading = state.status === 'creating' || state.status === 'deleting';
  const actionMessage = state.status === 'creating'
    ? 'Đang tạo đề thi...'
    : state.status === 'deleting' ? 'Đang xoá bài làm...' : 'Vui lòng chờ';

  const localForActiveTab = localExam
    && (
      localExam.category === (activeTab === 'co-so' ? 'CO_SO' : 'CHUYEN_MON')
    )
    ? localExam
    : null;

  return (
    <View className="flex-1" style={{ backgroundColor: colors.brand.background }}>
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center bg-white px-2 dark:bg-neutral-800"
        style={{ paddingTop: insets.top + 4, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-lg font-bold text-[#202244] dark:text-white">
          Đề thi trắc nghiệm
        </Text>
        <View className="size-10" />
      </View>

      <ExamTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <ScrollView
        className="flex-1 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {state.error && (
          <View className="mb-3 rounded-2xl bg-red-50 px-4 py-3 dark:bg-red-950">
            <Text className="text-sm text-red-600 dark:text-red-400">{state.error}</Text>
            <View className="mt-2 self-end">
              <Button
                label="Thử lại"
                variant="outline"
                size="sm"
                onPress={() => refreshFromStorage(activeTab)}
              />
            </View>
          </View>
        )}

        {localForActiveTab
          ? (
              <ResumeExamCard
                examName={customExamName || localForActiveTab.exam.name || `Đề ${examTabLabel(activeTab)}`}
                startedAt={localForActiveTab.startedAt}
                timeLeft={localForActiveTab.timeLeft}
                totalQuestions={localForActiveTab.userAnswers.length}
                answeredQuestions={localForActiveTab.userAnswers.filter(a => a.chosenOption).length}
                onContinue={handleTriggerCreate}
                onDelete={handleDelete}
                isDeleting={state.status === 'deleting'}
              />
            )
          : (
              <CreateExamCard
                activeTab={activeTab}
                onCreate={handleTriggerCreate}
                value={customExamName}
                onChange={setCustomExamName}
              />
            )}

        <View className="mt-6">
          <Text className="mb-2 text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            Lưu ý
          </Text>
          <Text className="text-sm/6 text-neutral-600 dark:text-neutral-300">
            • Mỗi đề gồm 40 câu hỏi ngẫu nhiên trong mục đã chọn.
            {'\n'}
            • Bạn có thể tạm dừng và quay lại làm tiếp bất cứ lúc nào.
            {'\n'}
            • Đạt từ 70% số câu đúng trở lên được tính là đỗ.
          </Text>
        </View>
      </ScrollView>

      {conflictModalVisible && (
        <ConflictModal
          targetTab={conflictTarget ?? activeTab}
          onClose={() => setConflictModalVisible(false)}
          onConfirm={handleResolveConflict}
          loading={isActionLoading}
        />
      )}

      {isActionLoading && (
        <View
          className="absolute inset-0 items-center justify-center bg-black/40"
          pointerEvents="auto"
        >
          <View className="min-w-[200px] items-center rounded-3xl bg-white px-6 py-5 dark:bg-neutral-800">
            <ActivityIndicator />
            <Text className="mt-2 text-sm font-semibold text-[#202244] dark:text-white">
              {actionMessage}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

/**
 * Modal xác nhận: đang có bài làm dở của tab khác.
 * - "Bỏ qua" → đóng modal, không làm gì.
 * - "Tạo mới" → xoá local cũ + tạo lại.
 */
function ConflictModal({
  targetTab,
  onClose,
  onConfirm,
  loading,
}: {
  targetTab: ExamTab;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}) {
  return (
    <View
      className="absolute inset-0 items-center justify-center bg-black/40 px-8"
      pointerEvents="auto"
    >
      <View className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800">
        <View className="px-6 pt-6 pb-4">
          <Text className="mb-2 text-center text-lg font-bold text-[#202244] dark:text-white">
            Đang có bài làm dở
          </Text>
          <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
            {'Bạn đang có bài thi '}
            {examTabLabel(targetTab === 'co-so' ? 'chuyen-mon' : 'co-so')}
            {' làm dở.\nTạo đề mới sẽ xoá bài làm dở đó. Bạn có chắc muốn tiếp tục?'}
          </Text>
        </View>
        <View className="h-px bg-neutral-200 dark:bg-neutral-700" />
        <View className="flex-row items-center justify-end gap-6 px-6 py-4">
          <Pressable onPress={onClose} hitSlop={8}>
            <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
              Bỏ qua
            </Text>
          </Pressable>
          <Pressable onPress={onConfirm} hitSlop={8} disabled={loading}>
            <Text className="text-base font-semibold text-danger-500">
              {loading ? 'Đang tạo...' : 'Tạo mới'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
