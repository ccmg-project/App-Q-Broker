import { useRouter } from 'expo-router';
import * as React from 'react';
import { FocusAwareStatusBar, View } from '@/components/ui';
import { LockMark } from '@/components/ui/icons';
import { useRegister } from '@/lib/auth/hooks';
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
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [acceptedPolicy, setAcceptedPolicy] = React.useState(false);
  const router = useRouter();
  const register = useRegister();

  const handleRegister = React.useCallback(async () => {
    await register({ username, email, password });
    router.replace('/');
  }, [email, password, register, router, username]);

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
              autoComplete="username"
              label={translate('auth.register.usernameLabel')}
              onChangeText={setUsername}
              placeholder="Jacob josef"
              testID="register-username-input"
              value={username}
            />

            <FloatingInput
              autoCapitalize="none"
              autoComplete="email"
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

          {/* Nút gửi form đăng ký. */}
          <AuthSubmitButton
            label={translate('auth.register.submit')}
            onPress={handleRegister}
            testID="register-submit-button"
            topMarginClassName="mt-6"
          />

          {/* Nhóm nút đăng ký bằng mạng xã hội. */}
          <View className="mt-8 flex-row items-center justify-center gap-5">
            <SocialIconButton
              source={twitterIcon}
              testID="register-twitter-button"
            />
            <SocialIconButton
              source={googleIcon}
              testID="register-google-button"
            />
            <SocialIconButton
              source={linkedinIcon}
              testID="register-linkedin-button"
            />
          </View>
        </View>
      </View>
    </>
  );
}
