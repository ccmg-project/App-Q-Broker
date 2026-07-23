import { Link, useRouter } from 'expo-router';
import * as React from 'react';
import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { LockMark } from '@/components/ui/icons';
import { useLogin } from '@/lib/auth/hooks';
import { translate } from '@/lib/i18n';
import {
  AuthBackground,
  AuthHeader,
  AuthSubmitButton,
  AuthToggle,
  FloatingInput,
} from './components';

export function LoginScreen() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [rememberMe, setRememberMe] = React.useState(true);
  const router = useRouter();
  const login = useLogin();

  const handleLogin = React.useCallback(async () => {
    await login({ email, password });
    router.replace('/');
  }, [email, login, password, router]);

  return (
    <>
      <FocusAwareStatusBar />
      <View className="flex-1 bg-white">
        {/* Ảnh nền xanh ở góc trên trái của màn hình đăng nhập. */}
        <AuthBackground testID="login-background" />

        <View className="flex-1 px-7 pt-[60px] pb-14">
          {/* Tiêu đề chào mừng nằm đè lên vùng ảnh nền. */}
          <AuthHeader
            eyebrow={translate('auth.login.welcome')}
            title={translate('auth.login.title')}
          />

          {/* Nhóm input đăng nhập gồm email và mật khẩu. */}
          <View className="gap-5">
            <FloatingInput
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              label={translate('auth.login.emailLabel')}
              onChangeText={setEmail}
              placeholder="Jacob@gmail.com"
              testID="login-email-input"
              value={email}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="password"
              label={translate('auth.login.passwordLabel')}
              onChangeText={setPassword}
              placeholder="********"
              rightAccessory={<LockMark />}
              secureTextEntry
              testID="login-password-input"
              value={password}
            />
          </View>

          {/* Dòng tùy chọn ghi nhớ đăng nhập và link quên mật khẩu. */}
          <View className="mt-4 flex-row items-center justify-between">
            <AuthToggle
              label={translate('auth.login.rememberMe')}
              onPress={() => setRememberMe(value => !value)}
              testID="login-remember-button"
              value={rememberMe}
            />

            <Link href="/forgot-password" testID="login-forgot-link">
              <Text className="text-xs text-neutral-600 dark:text-neutral-600">
                {translate('auth.login.forgotPassword')}
              </Text>
            </Link>
          </View>

          {/* Nút gửi form đăng nhập. */}
          <AuthSubmitButton
            label={translate('auth.login.submit')}
            onPress={handleLogin}
            testID="login-submit-button"
            topMarginClassName="mt-16"
          />
        </View>
      </View>
    </>
  );
}
