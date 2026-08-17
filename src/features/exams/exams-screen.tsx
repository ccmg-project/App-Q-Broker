import type { ExamTab } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable, Text, View } from '@/components/ui';

import { ConflictModal } from './components/conflict-modal';
import { CreateExamCard } from './components/create-exam-card';
import { ExamTabBar } from './components/exam-tab-bar';
import { ResumeExamCard } from './components/resume-exam-card';
import { useCustomExamFlow, getCategoryLabel, getNextExamNumber } from './hooks/use-custom-exam-flow';
import { examTabLabel, toApiCategory } from './types';

// Helper to get default exam name for a tab
function getDefaultExamName(tab: ExamTab): string {
  const category = toApiCategory(tab);
  const number = getNextExamNumber(category);
  const categoryLabel = getCategoryLabel(category);
  return `Đề tự luyện ${categoryLabel} #${number}`;
}

export function ExamsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState<ExamTab>('co-so');

  // Default exam name computed from current tab
  const defaultExamName = React.useMemo(
    () => getDefaultExamName(activeTab),
    [activeTab],
  );

  const [customExamName, setCustomExamName] = React.useState(defaultExamName);
  const [conflictModalVisible, setConflictModalVisible] = React.useState(false);
  const [conflictTarget, setConflictTarget] = React.useState<ExamTab | null>(null);

  const flow = useCustomExamFlow();
  const { state, localExam, ensureExamForTab, createExam, clearLocalExam, refreshFromStorage } = flow;

  // Mỗi lần đổi tab → load lại local tương ứng và reset tên.
  const handleTabChange = React.useCallback(
    (tab: ExamTab) => {
      setActiveTab(tab);
      setCustomExamName(getDefaultExamName(tab));
      refreshFromStorage(tab);
    },
    [refreshFromStorage],
  );

  const handleTriggerCreate = React.useCallback(async () => {
    const result = await ensureExamForTab(activeTab);
    if (!result) {
      return;
    }
    if (result.kind === 'conflict') {
      setConflictTarget(activeTab);
      setConflictModalVisible(true);
      return;
    }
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
    <View className="flex-1">
      {/* Header */}
      <View
        className="flex-row items-center px-4 bg-white"
        style={{ paddingTop: insets.top + 8, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2 -ml-2" hitSlop={8}>
          <Text className="text-2xl text-[#202244]">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-lg font-bold text-[#202244]">
          Bộ đề tổng hợp
        </Text>
      </View>

      {/* Tab Bar */}
      <ExamTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {state.error && (
          <View className="mx-4 mt-4 rounded-2xl bg-red-50 px-4 py-3">
            <Text className="text-sm text-red-600">{state.error}</Text>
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
                defaultName={defaultExamName}
              />
            )}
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
          <View className="min-w-50 items-center rounded-3xl bg-white px-6 py-5">
            <ActivityIndicator />
            <Text className="mt-2 text-sm font-semibold text-[#202244]">
              {actionMessage}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
