import type { TxKeyPath } from '@/lib/i18n/utils';
import * as React from 'react';
import { ActivityIndicator } from 'react-native';
import { Input, Modal, Pressable, Text, useModal, View } from '@/components/ui';
import { translate } from '@/lib/i18n';
import { formatBirthDate, normalizeBirthDate } from './profile-date';

type ProfileField = 'name' | 'phoneNumber' | 'gender' | 'bod';

const FIELD_TITLES: Record<ProfileField, TxKeyPath> = {
  name: 'settings.profile.edit.name',
  phoneNumber: 'settings.profile.edit.phoneNumber',
  gender: 'settings.profile.edit.gender',
  bod: 'settings.profile.edit.bod',
};

const GENDER_OPTIONS = ['male', 'female', 'other'] as const;

const FIELD_PLACEHOLDERS: Record<Exclude<ProfileField, 'gender'>, TxKeyPath> = {
  name: 'settings.profile.placeholders.name',
  phoneNumber: 'settings.profile.placeholders.phoneNumber',
  bod: 'settings.profile.placeholders.bod',
};

const GENDER_LABELS: Record<(typeof GENDER_OPTIONS)[number], TxKeyPath> = {
  male: 'settings.profile.gender-options.male',
  female: 'settings.profile.gender-options.female',
  other: 'settings.profile.gender-options.other',
};

export { GENDER_LABELS };

type ProfileFieldSheetProps = {
  field: ProfileField | null;
  value?: string | null;
  visible: boolean;
  saving: boolean;
  error?: string;
  onClose: () => void;
  onSave: (value: string) => Promise<void>;
};

export function ProfileFieldSheet({
  field,
  value,
  visible,
  saving,
  error,
  onClose,
  onSave,
}: ProfileFieldSheetProps) {
  const initialValue = field === 'bod' ? formatBirthDate(value) : value ?? '';
  const [draft, setDraft] = React.useState(initialValue);
  const hasChanged = draft !== initialValue;
  const { ref, present, dismiss } = useModal();

  React.useEffect(() => {
    if (visible) {
      present();
    }
    else {
      dismiss();
    }
  }, [dismiss, present, visible]);

  const handleDismiss = React.useCallback(() => {
    if (visible && !saving) {
      onClose();
    }
  }, [onClose, saving, visible]);

  if (!field)
    return null;

  const title = translate(FIELD_TITLES[field]);
  const isGender = field === 'gender';
  const isBirthDate = field === 'bod';

  return (
    <Modal
      ref={ref}
      title={title}
      snapPoints={['48%']}
      onDismiss={handleDismiss}
    >
      <View className="flex-1 px-4 pb-8">
        {isGender
          ? (
              <View className="gap-3 px-2">
                {GENDER_OPTIONS.map(option => (
                  <Pressable
                    key={option}
                    onPress={() => setDraft(option)}
                    className={`rounded-xl border px-4 py-3 ${draft === option ? 'border-blue-500 bg-blue-50 dark:bg-blue-950' : 'border-neutral-200 dark:border-neutral-700'}`}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: draft === option }}
                  >
                    <Text className="text-base text-neutral-900 dark:text-white">
                      {translate(GENDER_LABELS[option])}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )
          : (
              <Input
                autoCapitalize={field === 'name' ? 'words' : 'none'}
                keyboardType={field === 'phoneNumber' ? 'phone-pad' : 'default'}
                onChangeText={setDraft}
                placeholder={translate(FIELD_PLACEHOLDERS[field as Exclude<ProfileField, 'gender'>])}
                value={draft}
              />
            )}

        {error && (
          <Text className="mt-3 text-sm text-danger-600 dark:text-danger-400">{error}</Text>
        )}

        <Pressable
          onPress={() => void onSave(isBirthDate ? normalizeBirthDate(draft) : draft.trim())}
          disabled={saving || !hasChanged}
          className="mt-6 items-center rounded-xl bg-[#26313D] px-4 py-3 disabled:opacity-50"
          accessibilityRole="button"
        >
          {saving
            ? <ActivityIndicator color="#FFFFFF" />
            : <Text className="text-base font-semibold text-white">{translate('settings.profile.save')}</Text>}
        </Pressable>
      </View>
    </Modal>
  );
}

export type { ProfileField };
