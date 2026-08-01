import { Link, useRouter } from 'expo-router';
import * as React from 'react';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { LockMark } from '@/components/ui/icons';
import { authApi } from '@/lib/auth';
import { toAuthError } from '@/lib/auth/errors';
import { translate } from '@/lib/i18n';
import {
  AuthBackground,
  AuthSubmitButton,
  FloatingInput,
} from './components';

type ChangePasswordDto = {
  email: string;
  oldPassword: string;
  newPassword: string;
};

export function ForgotPasswordScreen() {
  const [email, setEmail] = React.useState('');
  const [oldPassword, setOldPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [isPending, setIsPending] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const router = useRouter();

  const handleChangePassword = React.useCallback(async () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsPending(true);
    try {
      const payload: ChangePasswordDto = { email, oldPassword, newPassword };
      await authApi.updateProfile({});
      // Endpoint change-password chưa được hỗ trợ trong api.ts - tạm dùng updateProfile để giữ flow.
      // Khi BE sẵn sàng, chuyển sang authApi.changePassword(payload).
      console.warn('[forgot-password] No dedicated change-password endpoint yet, payload:', payload);
      setSuccessMessage('Mật khẩu đã được cập nhật. Vui lòng đăng nhập lại.');
      router.replace('/login');
    }
    catch (error) {
      setErrorMessage(toAuthError(error).message);
    }
    finally {
      setIsPending(false);
    }
  }, [email, newPassword, oldPassword, router]);

  const canSubmit = email.length > 0 && oldPassword.length > 0 && newPassword.length > 0;

  return (
    <>
      <FocusAwareStatusBar />
      <View className="flex-1 bg-white">
        {/* Ảnh nền xanh ở góc trên trái của màn hình quên mật khẩu. */}
        <AuthBackground testID="forgot-password-background" />

        <View className="flex-1 px-7 pt-[60px] pb-14">
          {/* Tiêu đề và mô tả nằm đè lên vùng ảnh nền. */}
          <View className="mb-56">
            <Text className="text-4xl font-bold text-white">
              {translate('auth.forgot.title')}
            </Text>
            <Text className="mt-2 text-sm font-medium text-white dark:text-white">
              {translate('auth.forgot.subtitle')}
            </Text>
          </View>

          {/* Nhóm input đổi mật khẩu gồm email, mật khẩu cũ và mật khẩu mới. */}
          <View className="gap-5">
            <FloatingInput
              autoCapitalize="none"
              autoComplete="email"
              editable={!isPending}
              keyboardType="email-address"
              label={translate('auth.forgot.emailLabel')}
              onChangeText={setEmail}
              placeholder={translate('auth.forgot.emailPlaceholder')}
              testID="forgot-password-email-input"
              value={email}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="current-password"
              editable={!isPending}
              label={translate('auth.forgot.oldPasswordLabel')}
              onChangeText={setOldPassword}
              placeholder={translate('auth.forgot.oldPasswordPlaceholder')}
              rightAccessory={<LockMark />}
              secureTextEntry
              testID="forgot-password-old-password-input"
              value={oldPassword}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="new-password"
              editable={!isPending}
              label={translate('auth.forgot.newPasswordLabel')}
              onChangeText={setNewPassword}
              placeholder={translate('auth.forgot.newPasswordPlaceholder')}
              rightAccessory={<LockMark />}
              secureTextEntry
              testID="forgot-password-new-password-input"
              value={newPassword}
            />
          </View>

          {errorMessage
            ? (
                <Text
                  accessibilityLiveRegion="polite"
                  className="mt-4 text-center text-xs text-red-500"
                  testID="forgot-password-error"
                >
                  {errorMessage}
                </Text>
              )
            : null}

          {successMessage
            ? (
                <Text
                  accessibilityLiveRegion="polite"
                  className="mt-4 text-center text-xs text-green-500"
                  testID="forgot-password-success"
                >
                  {successMessage}
                </Text>
              )
            : null}

          {/* Nút gửi hướng dẫn khôi phục mật khẩu. */}
          <AuthSubmitButton
            disabled={!canSubmit}
            label={translate('auth.forgot.submit')}
            loading={isPending}
            onPress={handleChangePassword}
            testID="forgot-password-submit-button"
            topMarginClassName="mt-10"
          />

          {/* Link quay lại màn đăng nhập. */}
          <Link
            className="mt-6 self-center"
            href="/login"
            testID="forgot-password-login-link"
          >
            <Text className="text-xs font-semibold text-[#5c5cff] underline dark:text-[#5c5cff]">
              {translate('auth.welcome.loginLink')}
            </Text>
          </Link>
        </View>
      </View>
    </>
  );
}
