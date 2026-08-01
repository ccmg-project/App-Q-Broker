import type { ProfileField } from './components/profile-field-sheet';
import { router } from 'expo-router';
import * as React from 'react';
import { ScrollView, useColorScheme } from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { ArrowRight } from '@/components/ui/icons';
import { useAuth, useUpdateProfile } from '@/lib/auth/hooks';
import { translate } from '@/lib/i18n';
import { formatBirthDate } from './components/profile-date';
import { GENDER_LABELS, ProfileFieldSheet } from './components/profile-field-sheet';

export function ProfileScreen() {
  const isDark = useColorScheme() === 'dark';
  const { user } = useAuth();
  const updateProfile = useUpdateProfile();
  const [activeField, setActiveField] = React.useState<ProfileField | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string>();

  const handleOpenField = React.useCallback((field: ProfileField) => {
    setError(undefined);
    setActiveField(field);
  }, []);

  const handleCloseSheet = React.useCallback(() => {
    if (!saving)
      setActiveField(null);
  }, [saving]);

  const handleSaveField = React.useCallback(async (value: string) => {
    if (!activeField)
      return;

    setSaving(true);
    setError(undefined);
    try {
      await updateProfile({ [activeField]: value });
      setActiveField(null);
    }
    catch {
      setError(translate('settings.profile.update-error'));
    }
    finally {
      setSaving(false);
    }
  }, [activeField, updateProfile]);

  return (
    <View className="flex-1 bg-slate-50 dark:bg-neutral-950">
      <FocusAwareStatusBar />
      <View className="flex-row items-center justify-between border-b border-neutral-100 bg-white px-4 pt-12 pb-3 dark:border-neutral-800 dark:bg-neutral-900">
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
        >
          <View className="rotate-180">
            <ArrowRight
              width={22}
              height={22}
              color={isDark ? '#FFFFFF' : '#000000'}
            />
          </View>
        </Pressable>
        <Text className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {translate('settings.personal-information')}
        </Text>
        <View className="w-10" />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Mỗi dòng mở bottom sheet riêng để chỉnh sửa ngay field tương ứng. */}
        <ProfileRow field="name" label={translate('settings.profile.name')} value={user?.name} onPress={handleOpenField} />
        <ProfileRow label={translate('settings.profile.email')} value={user?.email} />
        <ProfileRow field="phoneNumber" label={translate('settings.profile.phone')} value={user?.phoneNumber} onPress={handleOpenField} />
        <ProfileRow field="gender" label={translate('settings.profile.gender')} value={user?.gender ? translate(GENDER_LABELS[user.gender as keyof typeof GENDER_LABELS]) : undefined} onPress={handleOpenField} />
        <ProfileRow field="bod" label={translate('settings.profile.birth-date')} value={formatBirthDate(user?.bod)} onPress={handleOpenField} />
      </ScrollView>

      <ProfileFieldSheet
        key={activeField}
        field={activeField}
        value={activeField ? user?.[activeField] : undefined}
        visible={Boolean(activeField)}
        saving={saving}
        error={error}
        onClose={handleCloseSheet}
        onSave={handleSaveField}
      />
    </View>
  );
}

type ProfileRowProps = {
  field?: ProfileField;
  label: string;
  value?: string | null;
  onPress?: (field: ProfileField) => void;
};

function ProfileRow({ field, label, value, onPress }: ProfileRowProps) {
  const content = (
    <View className="mb-3 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">{label}</Text>
      <Text className="mt-1 text-base text-neutral-900 dark:text-neutral-100">
        {value || translate('settings.profile.not-provided')}
      </Text>
    </View>
  );

  if (!field || !onPress)
    return content;
  return <Pressable onPress={() => onPress(field)}>{content}</Pressable>;
}
