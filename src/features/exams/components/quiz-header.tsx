import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';
import { Clock } from '@/components/ui/icons';

type QuizHeaderProps = {
  minutes: number;
  seconds: number;
  answered: number;
  total: number;
  onSubmit: () => void;
};

/**
 * Header trên cùng của QuizScreen - đồng hồ đếm ngược + tiến độ + nút nộp bài.
 * Mirror với `Timer` component trong mini-app nhưng inline để giảm file.
 */
export function QuizHeader({ minutes, seconds, answered, total, onSubmit }: QuizHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="flex-row items-center justify-between border-b border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top, paddingBottom: 10 }}
    >
      <View className="flex-row items-center gap-2">
        <Clock color={colors.brand.primary} width={20} height={20} />
        <Text className="text-base font-bold text-[#202244] dark:text-white">
          {`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
        </Text>
      </View>
      <Text className="text-sm text-neutral-500 dark:text-neutral-300">
        {`${answered}/${total} câu`}
      </Text>
      <View
        className="rounded-full px-4 py-2"
        style={{ backgroundColor: colors.brand.primary }}
      >
        <Text
          onPress={onSubmit}
          className="text-sm font-bold tracking-wider text-white uppercase"
        >
          Nộp bài
        </Text>
      </View>
    </View>
  );
}
