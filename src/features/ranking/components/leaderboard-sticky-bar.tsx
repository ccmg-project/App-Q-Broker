import { View, Text } from '@/components/ui';
import { UserRankInfo } from '@/features/home/components/user-rank-info';
import { ChevronRight } from '@/components/ui/icons';
import type { MyRankResponse } from '../ranking-types';

interface LeaderboardStickyBarProps {
  myRank: MyRankResponse;
  showSticky: boolean;
}

export const LeaderboardStickyBar: React.FC<LeaderboardStickyBarProps> = ({
  myRank,
  showSticky,
}) => {
  return (
    <View
      className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-slate-800 bg-slate-900 px-4 py-4 shadow-xl"
      style={{
        transform: [{ translateY: showSticky ? 0 : 200 }],
        opacity: showSticky ? 1 : 0,
      }}
    >
      <UserRankInfo myRank={myRank} variant="dark" showRank={false} />
      <View className="my-1 border-t border-slate-800" />
      <View className="flex-row items-center justify-between">
        <Text className="text-xs font-semibold text-amber-300">
          Cần thêm {myRank.nextRankPoint?.toLocaleString() ?? 0} Point để vượt hạng #
          {myRank.rank - 1}
        </Text>
        <ChevronRight color="#FCD34D" width={16} height={16} />
      </View>
    </View>
  );
};
