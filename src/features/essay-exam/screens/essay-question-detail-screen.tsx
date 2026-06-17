import type { EssayQuestion, EssayRubricCriterion } from '@/features/essay-exam/types/essay-question.type';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ActivityIndicator,
  FocusAwareStatusBar,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { Book, Chevron, ClipboardCheck, Clock, Document, Essay, XCircle } from '@/components/ui/icons';
import { EssayEditor } from '@/features/essay-exam/components/essay-editor';
import { EssayFeedbackPanel } from '@/features/essay-exam/components/essay-feedback-panel';
import { EssaySubmissionHistory } from '@/features/essay-exam/components/essay-submission-history';
import {
  CATEGORY_LABELS,
  DIFFICULTY_BADGE_CLASSES,
  DIFFICULTY_LABELS,
  ESSAY_EXAM_COPY,
} from '@/features/essay-exam/constants/essay-exam.constant';
import { useEssayAttempt } from '@/features/essay-exam/hooks/use-essay-attempt';
import { useEssayQuestion } from '@/features/essay-exam/hooks/use-essay-question';

type DetailTab = 'write' | 'answer' | 'history';

type Attempt = ReturnType<typeof useEssayAttempt>;

const DETAIL_TABS: { key: DetailTab; label: string }[] = [
  { key: 'write', label: 'Làm bài' },
  { key: 'answer', label: 'Đáp án' },
  { key: 'history', label: 'Lịch sử' },
];

function Header({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top }}
    >
      <View className="flex-row items-center px-2 pb-3">
        <Pressable onPress={onBack} className="p-2" hitSlop={8}>
          <Chevron left color="#2E3C4B" width={24} height={24} />
        </Pressable>

        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          {title}
        </Text>

        <Pressable onPress={onBack} className="p-2" hitSlop={8}>
          <XCircle color="#737373" width={18} height={18} />
        </Pressable>
      </View>
    </View>
  );
}

function MetaChip({
  label,
  value,
  className = 'bg-neutral-100 dark:bg-neutral-700',
  textClassName = 'text-neutral-700 dark:text-neutral-100',
}: {
  label: string;
  value: string;
  className?: string;
  textClassName?: string;
}) {
  return (
    <View className={`rounded-2xl px-3 py-2 ${className}`}>
      <Text className="text-[11px] font-medium text-neutral-400 uppercase dark:text-neutral-500">
        {label}
      </Text>
      <Text className={`mt-1 text-sm font-semibold ${textClassName}`} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <View className="mb-3 flex-row items-start gap-2">
      <View className="mt-0.5">{icon}</View>
      <View className="flex-1">
        <Text className="text-base font-semibold text-neutral-900 dark:text-white">
          {title}
        </Text>
        {subtitle && (
          <Text className="mt-0.5 text-xs/5 text-neutral-500 dark:text-neutral-400">
            {subtitle}
          </Text>
        )}
      </View>
    </View>
  );
}

function QuestionSummary({ question }: { question: EssayQuestion }) {
  const difficultyStyle = DIFFICULTY_BADGE_CLASSES[question.difficulty];

  return (
    <View className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800">
      <View className="flex-row items-start gap-3">
        <View className="size-12 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-700">
          <Book color="#2E3C4B" width={24} height={24} />
        </View>
        <View className="flex-1">
          <Text className="text-xs font-semibold text-[#4a6a8a] uppercase dark:text-neutral-300">
            Câu hỏi tự luận
          </Text>
          <Text className="mt-1 text-xl font-bold text-neutral-900 dark:text-white">
            {question.title}
          </Text>
        </View>
      </View>

      <View className="mt-4 flex-row gap-2">
        <View className="flex-1">
          <MetaChip label="Danh mục" value={CATEGORY_LABELS[question.category]} />
        </View>
        <View className="flex-1">
          <MetaChip
            label="Độ khó"
            value={DIFFICULTY_LABELS[question.difficulty]}
            className={difficultyStyle.container}
            textClassName={difficultyStyle.text}
          />
        </View>
      </View>

      <View className="mt-3 flex-row items-center gap-1">
        <Clock color="#737373" width={14} height={14} />
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          Thời lượng gợi ý:
          {' '}
          {question.estimatedMinutes}
          {' '}
          phút
        </Text>
      </View>

      <View className="mt-4 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-700">
        <Text className="text-sm/6 text-neutral-700 dark:text-neutral-100">
          {question.prompt}
        </Text>
      </View>
    </View>
  );
}

function DetailTabs({
  activeTab,
  onChange,
}: {
  activeTab: DetailTab;
  onChange: (tab: DetailTab) => void;
}) {
  return (
    <View className="mx-4 mt-4 flex-row rounded-2xl bg-white p-1 shadow-sm dark:bg-neutral-800">
      {DETAIL_TABS.map(tab => (
        <Pressable
          key={tab.key}
          onPress={() => onChange(tab.key)}
          className={`h-10 flex-1 items-center justify-center rounded-xl ${
            activeTab === tab.key ? 'bg-[#2E3C4B]' : 'bg-transparent'
          }`}
          accessibilityRole="button"
        >
          <Text
            className={`text-sm font-semibold ${
              activeTab === tab.key
                ? 'text-white'
                : 'text-neutral-500 dark:text-neutral-300'
            }`}
          >
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`h-12 flex-1 items-center justify-center rounded-xl ${
        isPrimary ? 'bg-[#2E3C4B]' : 'border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800'
      } ${disabled ? 'opacity-60' : ''}`}
      accessibilityRole="button"
    >
      <Text
        className={`text-sm font-semibold ${
          isPrimary ? 'text-white' : 'text-[#2E3C4B] dark:text-white'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function WritePanel({
  attempt,
  onShowAnswer,
  onShowHistory,
}: {
  attempt: Attempt;
  onShowAnswer: () => void;
  onShowHistory: () => void;
}) {
  const editorError = attempt.validationError ?? attempt.submitError;

  return (
    <View className="mx-4 mt-4">
      <SectionTitle
        icon={<Document color="#2E3C4B" width={20} height={20} />}
        title={ESSAY_EXAM_COPY.editorTitle}
        subtitle="Bản nháp được lưu tự động khi bạn viết."
      />

      <EssayEditor
        value={attempt.answer}
        onChangeText={attempt.setAnswer}
        saveState={attempt.saveState}
        draftUpdatedAt={attempt.draftUpdatedAt}
        disabled={attempt.isSubmitPending || attempt.isDraftLoading}
        error={editorError}
      />

      <View className="mt-4 flex-row gap-3">
        <ActionButton label="Xem đáp án" variant="secondary" onPress={onShowAnswer} />
        <ActionButton
          label={attempt.isSubmitPending ? 'Đang nộp...' : ESSAY_EXAM_COPY.submitLabel}
          onPress={attempt.submit}
          disabled={attempt.isDraftLoading || attempt.isSubmitPending}
        />
      </View>

      {attempt.latestSubmission && (
        <View className="mt-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800">
          <Text className="text-sm font-semibold text-neutral-900 dark:text-white">
            Bài gần nhất đã được chấm
          </Text>
          <Text className="mt-1 text-sm/5 text-neutral-500 dark:text-neutral-400">
            Điểm:
            {' '}
            <Text className="font-bold text-[#2E3C4B] dark:text-white">
              {attempt.latestSubmission.feedback.score}
              /100
            </Text>
            . Có thể xem lại feedback và lịch sử nộp bài.
          </Text>
          <View className="mt-3 flex-row gap-3">
            <ActionButton label="Xem lịch sử" variant="secondary" onPress={onShowHistory} />
            <ActionButton label="Xem đáp án" onPress={onShowAnswer} />
          </View>
        </View>
      )}
    </View>
  );
}

function RubricPanel({ rubric }: { rubric: EssayRubricCriterion[] }) {
  return (
    <View className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800">
      <SectionTitle
        icon={<ClipboardCheck color="#2E3C4B" width={20} height={20} />}
        title="Thang điểm"
        subtitle="Dùng để tự kiểm tra bài làm trước khi nộp."
      />

      <View className="gap-3">
        {rubric.map(criterion => (
          <View
            key={criterion.id}
            className="border-t border-neutral-100 pt-3 dark:border-neutral-700"
          >
            <View className="flex-row items-center justify-between gap-3">
              <Text className="flex-1 text-sm font-semibold text-neutral-900 dark:text-white">
                {criterion.title}
              </Text>
              <Text className="text-sm font-bold text-[#2E3C4B] dark:text-white">
                {criterion.maxScore}
                {' '}
                điểm
              </Text>
            </View>
            <Text className="mt-1 text-xs/5 text-neutral-500 dark:text-neutral-400">
              {criterion.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function AnswerPanel({ question }: { question: EssayQuestion }) {
  return (
    <View className="mx-4 mt-4 gap-4">
      <View className="rounded-2xl bg-[#eef4fa] p-4 dark:bg-neutral-800">
        <Text className="text-sm font-semibold text-[#2E3C4B] dark:text-white">
          Gợi ý sử dụng đáp án
        </Text>
        <Text className="mt-1 text-sm/6 text-neutral-600 dark:text-neutral-300">
          Nên tự viết bài trước, sau đó mở đáp án để đối chiếu ý chính và cách lập luận.
        </Text>
      </View>

      <View className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800">
        <SectionTitle
          icon={<Book color="#2E3C4B" width={20} height={20} />}
          title={ESSAY_EXAM_COPY.sampleAnswerTitle}
        />
        <Text className="text-sm/6 text-neutral-700 dark:text-neutral-100">
          {question.sampleAnswer}
        </Text>
      </View>

      <RubricPanel rubric={question.rubric} />
    </View>
  );
}

function HistoryPanel({ attempt }: { attempt: Attempt }) {
  return (
    <View className="mx-4 mt-4 gap-4">
      {attempt.latestSubmission
        ? (
            <View>
              <SectionTitle
                icon={<Essay color="#2E3C4B" width={20} height={20} />}
                title={ESSAY_EXAM_COPY.feedbackTitle}
              />
              <EssayFeedbackPanel feedback={attempt.latestSubmission.feedback} />
            </View>
          )
        : (
            <View className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800">
              <Text className="text-sm font-semibold text-neutral-900 dark:text-white">
                Chưa có feedback
              </Text>
              <Text className="mt-1 text-sm/6 text-neutral-500 dark:text-neutral-400">
                Sau khi nộp bài, kết quả chấm mô phỏng sẽ xuất hiện tại đây.
              </Text>
            </View>
          )}

      <View>
        <SectionTitle
          icon={<Book color="#2E3C4B" width={20} height={20} />}
          title={ESSAY_EXAM_COPY.historyTitle}
        />
        <EssaySubmissionHistory submissions={attempt.submissions} />
      </View>
    </View>
  );
}

function LoadingState() {
  return (
    <View className="flex-1 items-center justify-center px-6">
      <ActivityIndicator />
      <Text className="mt-3 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Đang tải chi tiết câu hỏi...
      </Text>
    </View>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <View className="flex-1 items-center justify-center px-6">
      <Text className="text-center text-base font-semibold text-neutral-900 dark:text-white">
        Không mở được câu hỏi
      </Text>
      <Text className="mt-2 text-center text-sm/6 text-neutral-500 dark:text-neutral-400">
        {message}
      </Text>
    </View>
  );
}

export function EssayQuestionDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const questionId = Array.isArray(id) ? id[0] : id;
  const questionQuery = useEssayQuestion(questionId);
  const question = questionQuery.data ?? null;
  const attempt = useEssayAttempt(question, Boolean(question));
  const [activeTab, setActiveTab] = React.useState<DetailTab>('write');

  return (
    <View className="flex-1 bg-[#eff4f8] dark:bg-[#252728]">
      <FocusAwareStatusBar />
      <Header title="Chi tiết tự luận" onBack={() => router.back()} />

      {questionQuery.isLoading && <LoadingState />}

      {!questionQuery.isLoading && !question && (
        <ErrorState
          message={questionQuery.error instanceof Error
            ? questionQuery.error.message
            : 'Vui lòng quay lại danh sách và chọn câu hỏi khác.'}
        />
      )}

      {question && (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <QuestionSummary question={question} />
          <DetailTabs activeTab={activeTab} onChange={setActiveTab} />

          {activeTab === 'write' && (
            <WritePanel
              attempt={attempt}
              onShowAnswer={() => setActiveTab('answer')}
              onShowHistory={() => setActiveTab('history')}
            />
          )}

          {activeTab === 'answer' && <AnswerPanel question={question} />}
          {activeTab === 'history' && <HistoryPanel attempt={attempt} />}
        </ScrollView>
      )}
    </View>
  );
}
