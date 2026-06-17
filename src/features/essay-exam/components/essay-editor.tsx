import type { NInputProps } from '@/components/ui';

import { Input, Text, View } from '@/components/ui';
import { ESSAY_EXAM_COPY } from '@/features/essay-exam/constants/essay-exam.constant';

type DraftSaveState = 'idle' | 'saving' | 'saved' | 'error';

type EssayEditorProps = {
  value: string;
  onChangeText: (value: string) => void;
  saveState: DraftSaveState;
  draftUpdatedAt: string | null;
  disabled?: boolean;
  error?: string | null;
};

function formatDraftTime(value: string | null) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getSaveStatusLabel(saveState: DraftSaveState, draftUpdatedAt: string | null) {
  if (saveState === 'saving') {
    return 'Đang lưu nháp...';
  }

  if (saveState === 'error') {
    return 'Chưa lưu được nháp';
  }

  const savedAt = formatDraftTime(draftUpdatedAt);

  if (saveState === 'saved' && savedAt) {
    return `Đã lưu nháp lúc ${savedAt}`;
  }

  return 'Tự động lưu khi bạn viết';
}

export function EssayEditor({
  value,
  onChangeText,
  saveState,
  draftUpdatedAt,
  disabled = false,
  error,
}: EssayEditorProps) {
  const inputProps: NInputProps = {
    className:
      'min-h-[220px] rounded-2xl border border-neutral-200 bg-white px-4 py-4 text-sm/6 text-neutral-900 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white',
    editable: !disabled,
    multiline: true,
    onChangeText,
    placeholder: ESSAY_EXAM_COPY.editorPlaceholder,
    textAlignVertical: 'top',
    value,
  };

  return (
    <View>
      <Input {...inputProps} />
      <View className="mt-1 flex-row items-center justify-between gap-3">
        <Text className="flex-1 text-xs text-neutral-500 dark:text-neutral-400">
          {getSaveStatusLabel(saveState, draftUpdatedAt)}
        </Text>
        <Text className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {value.trim().length}
          {' '}
          ký tự
        </Text>
      </View>
      {error && (
        <Text className="mt-2 text-sm text-danger-600 dark:text-danger-400">
          {error}
        </Text>
      )}
    </View>
  );
}
