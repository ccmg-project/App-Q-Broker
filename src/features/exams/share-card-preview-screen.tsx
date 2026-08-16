import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Button,
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import colors from '@/components/ui/colors';

import { ShareCard } from './components/share-card';
import { useCurrentTier } from './hooks/use-current-tier';

/**
 * ShareCardPreviewScreen - dùng để xem trước ShareCard với mock data.
 * Mirror `ShareCardPreview` mini-app.
 */
const MOCK_QR_URL
  = 'data:image/png;base64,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';

export function ShareCardPreviewScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [seed, setSeed] = React.useState(0);
  const userTier = useCurrentTier();

  // Refresh mock data mỗi lần bấm "Làm mới mock data".
  // - Seed là state duy nhất tạo ra sự "ngẫu nhiên" từ deterministic hash → tránh
  //   gọi Math.random() trong render (rule react-hooks/purity).
  const mockResult = React.useMemo(() => {
    const pseudoRandom = ((seed * 9301 + 49297) % 233280) / 233280;
    const randomScore = Math.max(1, Math.min(40, Math.floor(pseudoRandom * 40) + 1));
    return {
      userName: 'Trần Xuân Phát',
      userAvatar: 'https://vfiles.alphacoders.com/921/92131.jpg',
      examName: 'Bài Thi Sát Hạnh Chứng Chỉ Hành Nghề Môi Giới Bất Động Sản',
      score: randomScore,
      totalQuestions: 40,
      percentage: Math.round((randomScore / 40) * 100),
      date: new Date().toLocaleDateString('vi-VN'),
      qrCodeUrl: MOCK_QR_URL,
    };
  }, [seed]);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.brand.background }}>
      <FocusAwareStatusBar />

      <View
        className="flex-row items-center bg-white px-2 dark:bg-neutral-800"
        style={{ paddingTop: insets.top + 4, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-lg font-bold text-[#202244] dark:text-white">
          Share Card Preview
        </Text>
        <View className="size-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 32, paddingHorizontal: 16, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-4 text-center text-sm text-neutral-500 italic">
          Trang này dùng để xem trước giao diện Share Card mà không cần thực hiện bài thi.
        </Text>

        <View className="mb-4 items-center">
          <View className="overflow-hidden rounded-2xl bg-white shadow-2xl">
            <ShareCard
              userName={mockResult.userName}
              userAvatar={mockResult.userAvatar}
              examName={mockResult.examName}
              score={mockResult.score}
              totalQuestions={mockResult.totalQuestions}
              percentage={mockResult.percentage}
              date={mockResult.date}
              qrCodeUrl={mockResult.qrCodeUrl}
              userTier={userTier ?? 'Đồng I'}
            />
          </View>
        </View>

        <View className="mt-2 flex-row gap-3">
          <Button
            label="Làm mới mock data"
            variant="outline"
            onPress={() => setSeed(prev => prev + 1)}
            className="flex-1"
          />
          <Button
            label="Test share"
            variant="default"
            onPress={() => console.log('[share-preview] share')}
            className="flex-1"
          />
        </View>

        <View className="mt-4 rounded-2xl bg-white p-4 dark:bg-neutral-800">
          <Text className="mb-2 text-sm font-bold text-[#202244] dark:text-white">
            Thông tin debug:
          </Text>
          <Text className="text-xs text-neutral-500">
            QR Code URL:
            {' '}
            {mockResult.qrCodeUrl.slice(0, 30)}
            ...
          </Text>
          <Text className="mt-1 text-xs text-neutral-500">
            Tier:
            {' '}
            {userTier ?? 'Đang tải...'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
