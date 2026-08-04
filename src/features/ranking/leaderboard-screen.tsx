import { useState } from 'react';
import { ScrollView, View, Text, Pressable } from '@/components/ui';
import { FocusAwareStatusBar } from '@/components/ui/focus-aware-status-bar';
import { Info } from '@/components/ui/icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { UserRankInfo } from '@/features/home/components/user-rank-info';
import { CrownFill } from '@/components/ui/icons';
import {
  LeaderboardPodium,
  LeaderboardList,
  LeaderboardStickyBar,
  LeaderboardDateSelector,
  LeaderboardTab,
} from './components';
import type {
  LeaderboardItem,
  LeaderboardPeriod,
  MyRankResponse,
} from './ranking-types';

// Mock data for demo
const mockLeaderboard: LeaderboardItem[] = [
  { rank: 1, displayName: 'Nguyễn Văn A', avatar: 'https://i.pravatar.cc/150?img=1', point: 12500, tier: 'Legend' },
  { rank: 2, displayName: 'Trần Thị B', avatar: 'https://i.pravatar.cc/150?img=2', point: 11800, tier: 'Master' },
  { rank: 3, displayName: 'Lê Văn C', avatar: 'https://i.pravatar.cc/150?img=3', point: 11200, tier: 'Master' },
  { rank: 4, displayName: 'Phạm Thị D', avatar: 'https://i.pravatar.cc/150?img=4', point: 10800, tier: 'Diamond' },
  { rank: 5, displayName: 'Hoàng Văn E', avatar: 'https://i.pravatar.cc/150?img=5', point: 10500, tier: 'Diamond' },
  { rank: 42, displayName: 'Bạn', avatar: 'https://i.pravatar.cc/150?img=8', point: 1250, tier: 'Silver', isCurrentUser: true },
];

const mockMyRank: MyRankResponse = {
  rank: 42,
  point: 1250,
  tier: 'Silver',
  pointsNeeded: 250,
  percentage: 75,
  nextRankPoint: 150,
};

export function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const [period, setPeriod] = useState<LeaderboardPeriod>('all_time');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showSticky, setShowSticky] = useState(false);
  const [loading] = useState(false);

  const myRank = mockMyRank;

  const handleScroll = (e: any) => {
    const scrollTop = e.nativeEvent.contentOffset.y;
    if (scrollTop > 120) {
      setShowSticky(true);
    } else {
      setShowSticky(false);
    }
  };

  const handleItemClick = (item: LeaderboardItem) => {
    console.log('Clicked on:', item.displayName);
  };

  const handleRulesPress = () => {
    router.push('/ranking-rules');
  };

  const top3 = mockLeaderboard.slice(0, 3);
  const remainingLeaderboard = mockLeaderboard.slice(3);

  return (
    <View className="flex-1 bg-slate-50">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center bg-white px-2"
        style={{ paddingTop: insets.top, paddingBottom: 8 }}
      >
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900">
          Bảng Xếp Hạng
        </Text>
        <Pressable
          onPress={handleRulesPress}
          className="p-2 rounded-full active:bg-slate-100"
          hitSlop={8}
        >
          <Info color="#64748B" width={20} height={20} />
        </Pressable>
      </View>

      {/* Tab Bar */}
      <LeaderboardTab period={period} setPeriod={setPeriod} />

      {/* Date Selector */}
      {period !== 'all_time' && (
        <LeaderboardDateSelector date={date} period={period} onChange={setDate} />
      )}

      {/* Scrollable Content */}
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={{ paddingHorizontal: 16, paddingBottom: 160 }}>
          {/* User Progress Card */}
          <View
            style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 16,
              backgroundColor: 'white',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            <UserRankInfo
              myRank={myRank}
              variant="light"
              showProgress
              showArrow
              showRank
              showRulesLink
            />
          </View>

          {/* Leaderboard List */}
          <View
            style={{
              marginTop: 16,
              backgroundColor: 'white',
              borderRadius: 16,
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            {/* Header */}
            <View
              style={{
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: '#F8FAFC',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#F8FAFC',
              }}
            >
              <Text style={{ fontWeight: 'bold', fontSize: 14, color: '#1E293B' }}>
                Top 100
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <CrownFill color="#F59E0B" width={14} height={14} />
                <Text style={{ fontSize: 12, color: '#64748B', fontWeight: '500' }}>
                  Vinh Danh
                </Text>
              </View>
            </View>

            {mockLeaderboard.length === 0 ? (
              <View style={{ padding: 32, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 14, color: '#94A3B8', textAlign: 'center' }}>
                  Chưa có học viên nào trong bảng xếp hạng kỳ này.
                </Text>
              </View>
            ) : (
              <>
                {/* Podium for Top 3 */}
                <LeaderboardPodium top3={top3} onClick={handleItemClick} />

                {/* Remaining List */}
                <View style={{ flexDirection: 'column' }}>
                  {remainingLeaderboard.map((item, index) => {
                    const isMe = !!item.isCurrentUser || (myRank && item.rank === myRank.rank);
                    return (
                      <LeaderboardList
                        key={`${item.displayName}-${index}`}
                        item={item}
                        isMe={isMe}
                        onClick={handleItemClick}
                      />
                    );
                  })}
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      {!loading && myRank && myRank.rank > 100 && (
        <LeaderboardStickyBar myRank={myRank} showSticky={showSticky} />
      )}
    </View>
  );
}
