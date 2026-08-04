import { View, Text, Pressable } from '@/components/ui';
import { Calendar } from '@/components/ui/icons';
import type { LeaderboardPeriod } from '../ranking-types';

interface LeaderboardDateSelectorProps {
  date: string;
  period: LeaderboardPeriod;
  onChange: (date: string) => void;
}

const parseDateString = (dateStr: string) => {
  const parts = dateStr.split('-');
  return {
    year: parseInt(parts[0], 10),
    month: parseInt(parts[1], 10),
    day: parseInt(parts[2] || '1', 10),
  };
};

export const LeaderboardDateSelector: React.FC<LeaderboardDateSelectorProps> = ({
  date,
  period,
}) => {
  const { month, year } = parseDateString(date);

  const getDisplayText = () => {
    if (period === 'month') {
      return `${String(month).padStart(2, '0')}/${year}`;
    }
    if (period === 'year') {
      return `${year}`;
    }
    return date.split('-').reverse().join('/');
  };

  return (
    <View className="flex-row items-center justify-between gap-2 bg-white px-4 py-2 border-b border-slate-100">
      <Text className="text-xs font-medium text-slate-500">
        Xem bảng xếp hạng chứa ngày:
      </Text>
      <View className="flex-row items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
        <Calendar color="#64748B" width={16} height={16} />
        <Text className="text-xs font-bold text-slate-700">
          {getDisplayText()}
        </Text>
      </View>
    </View>
  );
};
