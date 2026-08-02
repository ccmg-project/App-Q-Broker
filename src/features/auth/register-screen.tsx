import { useRouter } from 'expo-router';
import * as React from 'react';
import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { LockMark } from '@/components/ui/icons';
import { authLog, useRegister } from '@/lib/auth';
import { translate } from '@/lib/i18n';
import googleIcon from '../../../assets/social/google.svg';
import linkedinIcon from '../../../assets/social/linkedin.svg';
import twitterIcon from '../../../assets/social/twitter.svg';
import {
  AuthBackground,
  AuthHeader,
  AuthSubmitButton,
  AuthToggle,
  FloatingInput,
  SocialIconButton,
} from './components';

export function RegisterScreen() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [acceptedPolicy, setAcceptedPolicy] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const router = useRouter();
  const register = useRegister();

  const handleRegister = React.useCallback(async () => {
    if (!acceptedPolicy) {
      setErrorMessage('Vui lòng đồng ý điều khoản sử dụng trước khi tiếp tục.');
      authLog.warn('register', 'blocked: policy not accepted');
      return;
    }
    setErrorMessage(null);
    authLog.info('register', 'submit', {
      email: authLog.maskEmail(email),
      hasName: name.length > 0,
      hasPassword: password.length > 0,
    });
    try {
      await register.mutateAsync({ name, email, password });
      authLog.info('register', 'navigate → /');
      router.replace('/(app)');
    }
    catch (error) {
      authLog.error('register', 'submit failed', {
        message: error instanceof Error ? error.message : 'unknown',
        name: error instanceof Error ? error.name : 'unknown',
      });
      setErrorMessage(error instanceof Error ? error.message : 'Đăng ký thất bại.');
    }
  }, [acceptedPolicy, email, name, password, register, router]);

  const canSubmit = name.length > 0 && email.length > 0 && password.length > 0;

  return (
    <>
      <FocusAwareStatusBar />
      <View className="flex-1 bg-white">
        {/* Ảnh nền xanh ở góc trên trái của màn hình đăng ký. */}
        <AuthBackground testID="register-background" />

        <View className="flex-1 px-7 pt-12 pb-10">
          {/* Tiêu đề giới thiệu nằm trên vùng ảnh nền. */}
          <AuthHeader
            eyebrow={translate('auth.register.hello')}
            title={translate('auth.register.title')}
          />

          {/* Nhóm input đăng ký gồm tên người dùng, email và mật khẩu. */}
          <View className="gap-5">
            <FloatingInput
              autoCapitalize="words"
              autoComplete="name"
              editable={!register.isPending}
              label={translate('auth.register.usernameLabel')}
              onChangeText={setName}
              placeholder="Jacob josef"
              testID="register-username-input"
              value={name}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="email"
              editable={!register.isPending}
              keyboardType="email-address"
              label={translate('auth.register.emailLabel')}
              onChangeText={setEmail}
              placeholder="Jacob@gmail.com"
              testID="register-email-input"
              value={email}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="password-new"
              editable={!register.isPending}
              label={translate('auth.register.passwordLabel')}
              onChangeText={setPassword}
              placeholder={translate('auth.register.passwordPlaceholder')}
              rightAccessory={<LockMark />}
              secureTextEntry
              testID="register-password-input"
              value={password}
            />
          </View>

          {/* Toggle xác nhận đồng ý chính sách và điều khoản. */}
          <View className="mt-5">
            <AuthToggle
              label={translate('auth.register.policy')}
              onPress={() => setAcceptedPolicy(value => !value)}
              testID="register-policy-button"
              value={acceptedPolicy}
            />
          </View>

          {errorMessage
            ? (
                <Text
                  accessibilityLiveRegion="polite"
                  className="mt-4 text-center text-xs text-red-500"
                  testID="register-error"
                >
                  {errorMessage}
                </Text>
              )
            : null}

          {/* Nút gửi form đăng ký. */}
          <AuthSubmitButton
            disabled={!canSubmit}
            label={translate('auth.register.submit')}
            loading={register.isPending}
            onPress={handleRegister}
            testID="register-submit-button"
            topMarginClassName="mt-6"
          />

          {/* Nhóm nút đăng ký bằng mạng xã hội. */}
          <View className="mt-8 flex-row items-center justify-center gap-5">
            <SocialIconButton
              disabled={register.isPending}
              source={twitterIcon}
              testID="register-twitter-button"
            />
            <SocialIconButton
              disabled={register.isPending}
              source={googleIcon}
              testID="register-google-button"
            />
            <SocialIconButton
              disabled={register.isPending}
              source={linkedinIcon}
              testID="register-linkedin-button"
            />
          </View>
        </View>
      </View>
    </>
  );
}
