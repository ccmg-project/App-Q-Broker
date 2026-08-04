import { View, Text } from '@/components/ui';
import { Flash, Clock } from '@/components/ui/icons';

interface DailyCapBannerProps {
  cap: number;
}

export const DailyCapBanner: React.FC<DailyCapBannerProps> = ({ cap }) => {
  return (
    <View className="mx-4 mt-3 mb-2 flex-row items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5">
      <View className="flex-row items-center gap-2">
        <Flash color="#FCD34D" width={16} height={16} />
        <Text className="text-xs font-medium text-slate-300">
          Giới hạn điểm thưởng{' '}
          <Text className="font-bold text-amber-300">
            {cap.toLocaleString()} điểm
          </Text>
          /ngày
        </Text>
      </View>
      <View className="flex-row items-center gap-1 opacity-75">
        <Clock color="#CBD5E1" width={13} height={13} />
        <Text className="text-xs text-slate-400">00:00:00</Text>
      </View>
    </View>
  );
};
