import { Link } from 'expo-router';

import {
  FocusAwareStatusBar,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { translate } from '@/lib/i18n';
// @ts-expect-error - asset path may not resolve under TS; runtime works via metro
import logo from '../../../assets/logo/broker-trust.jpg';
import facebookIcon from '../../../assets/social/facebook.svg';
import googleIcon from '../../../assets/social/google.svg';
import linkedinIcon from '../../../assets/social/linkedin.svg';
import twitterIcon from '../../../assets/social/twitter.svg';
import { SocialIconButton } from './components';

export function WelcomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <View className="flex-1 bg-white">
        <ScrollView
          className="flex-1 bg-white"
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            paddingHorizontal: 28,
            paddingVertical: 48,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center">
            {/* Logo ứng dụng ở đầu màn welcome. */}
            <Image
              className="mb-32 size-36"
              contentFit="contain"
              source={logo}
              testID="welcome-logo"
            />

            {/* Tiêu đề và mô tả ngắn của màn chọn phương thức đăng ký. */}
            <Text className="mb-3 text-center text-3xl font-bold text-black dark:text-black">
              {translate('auth.welcome.title')}
            </Text>
            <Text className="mb-7 text-center text-xs text-neutral-500 dark:text-neutral-500">
              {translate('auth.welcome.subtitle')}
            </Text>

            {/* Nút tiếp tục bằng Facebook. */}
            <Pressable
              className="mb-5 h-12 w-full flex-row items-center justify-center rounded-full bg-[#5c5cff]"
              style={{
                elevation: 8,
                shadowColor: '#5c5cff',
                shadowOffset: {
                  width: 0,
                  height: 8,
                },
                shadowOpacity: 0.28,
                shadowRadius: 10,
              }}
              testID="welcome-facebook-button"
            >
              <Image
                className="mr-4 size-5"
                contentFit="contain"
                source={facebookIcon}
              />
              <Text className="text-sm font-bold text-white dark:text-white">
                {translate('auth.welcome.facebook')}
              </Text>
            </Pressable>

            {/* Nút chuyển sang form đăng ký bằng email hoặc số điện thoại. */}
            <Link href="/register" asChild>
              <Pressable
                className="mb-8 h-10 w-11/12 items-center justify-center rounded-full border border-neutral-500 bg-white dark:border-neutral-500 dark:bg-white"
                testID="welcome-email-phone-button"
              >
                <Text className="text-xs font-medium text-neutral-500 dark:text-neutral-500">
                  {translate('auth.welcome.emailPhone')}
                </Text>
              </Pressable>
            </Link>

            {/* Nhóm nút đăng ký bằng mạng xã hội. */}
            <View className="mb-10 flex-row items-center justify-center gap-4">
              <SocialIconButton
                source={twitterIcon}
                testID="welcome-twitter-button"
              />
              <SocialIconButton
                source={googleIcon}
                testID="welcome-google-button"
              />
              <SocialIconButton
                source={linkedinIcon}
                testID="welcome-linkedin-button"
              />
            </View>

            {/* Link chuyển sang màn đăng nhập khi đã có tài khoản. */}
            <View className="flex-row items-center justify-center">
              <Text className="text-xs font-semibold text-neutral-500 dark:text-neutral-500">
                {translate('auth.welcome.hasAccount')}
              </Text>
              <Link href="/login" testID="welcome-login-link">
                <Text className="text-xs font-semibold text-[#5c5cff] underline dark:text-[#5c5cff]">
                  {translate('auth.welcome.loginLink')}
                </Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
}
