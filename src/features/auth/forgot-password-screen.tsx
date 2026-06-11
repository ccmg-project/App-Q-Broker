import { Link } from 'expo-router';
import * as React from 'react';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { LockMark } from '@/components/ui/icons/lock-mark';
import { translate } from '@/lib/i18n';
import {
  AuthBackground,
  AuthSubmitButton,
  FloatingInput,
} from './components';

export function ForgotPasswordScreen() {
  const [email, setEmail] = React.useState('');
  const [oldPassword, setOldPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');

  const handleForgotPassword = React.useCallback(() => {
    // Placeholder to connect real change password API later.
  }, []);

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
              label={translate('auth.forgot.newPasswordLabel')}
              onChangeText={setNewPassword}
              placeholder={translate('auth.forgot.newPasswordPlaceholder')}
              rightAccessory={<LockMark />}
              secureTextEntry
              testID="forgot-password-new-password-input"
              value={newPassword}
            />
          </View>

          {/* Nút gửi hướng dẫn khôi phục mật khẩu. */}
          <AuthSubmitButton
            label={translate('auth.forgot.submit')}
            onPress={handleForgotPassword}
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
