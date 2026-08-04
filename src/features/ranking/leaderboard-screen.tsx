import type {
  LeaderboardItem,
  LeaderboardPeriod,
  MyRankResponse,
} from './ranking-types';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { FocusAwareStatusBar } from '@/components/ui/focus-aware-status-bar';
import { CrownFill, Info } from '@/components/ui/icons';
import { UserRankInfo } from '@/features/home/components/user-rank-info';
import { rankingLog, useLeaderboard, useMyRankingProfile } from '@/lib/ranking';
import {
  LeaderboardDateSelector,
  LeaderboardList,
  LeaderboardPodium,
  LeaderboardStickyBar,
  LeaderboardTab,
} from './components';

export function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const [period, setPeriod] = useState<LeaderboardPeriod>('all_time');
  const [date, setDate] = useState<string>(
    new Date().toISOString().split('T')[0],
  );
  const [showSticky, setShowSticky] = useState(false);

  // API hooks
  const {
    data: profile,
    isLoading: isLoadingProfile,
    error: profileError,
  } = useMyRankingProfile();
  const { data: leaderboard, isLoading: isLoadingLeaderboard }
    = useLeaderboard();

  // Transform API data to component format
  const myRank: MyRankResponse | undefined = profile
    ? {
        rank: profile.rank?.rank ?? 0,
        point: profile.totalPoints,
        tier: profile.tier.name,
        pointsNeeded: profile.progressToNextTier.remaining,
        percentage:
          profile.progressToNextTier.required > 0
            ? Math.round(
                (profile.progressToNextTier.current
                  / profile.progressToNextTier.required)
                * 100,
              )
            : 0,
        nextRankPoint: profile.nextTier?.threshold,
      }
    : undefined;

  // Transform leaderboard API response to component format
  const leaderboardData: LeaderboardItem[]
    = leaderboard?.map(entry => ({
      rank: entry.rank,
      displayName: entry.displayName ?? 'Anonymous',
      avatar: entry.avatar ?? undefined,
      point: entry.totalPoints,
      tier: entry.tier.name,
      isCurrentUser: entry.userId === profile?.userId,
    })) ?? [];

  const isLoading = isLoadingProfile || isLoadingLeaderboard;

  // Log errors
  useEffect(() => {
    if (profileError) {
      rankingLog.error('ui', 'Failed to load ranking profile', {
        message: profileError.message,
      });
    }
  }, [profileError]);

  const handleScroll = (e: any) => {
    const scrollTop = e.nativeEvent.contentOffset.y;
    if (scrollTop > 120) {
      setShowSticky(true);
    }
    else {
      setShowSticky(false);
    }
  };

  const handleItemClick = (item: LeaderboardItem) => {
    rankingLog.debug('ui', 'Clicked on leaderboard item', {
      rank: item.rank,
      displayName: item.displayName,
    });
  };

  const handleRulesPress = () => {
    router.push('/ranking-rules');
  };

  const top3 = leaderboardData.slice(0, 3);
  const rest = leaderboardData.slice(3);

  const renderLeaderboardContent = () => {
    if (isLoading) {
      return (
        <View className="items-center justify-center p-8">
          <ActivityIndicator size="large" color="#1E40AF" />
          <Text className="mt-2 text-sm text-slate-400">
            Đang tải bảng xếp hạng...
          </Text>
        </View>
      );
    }
    if (leaderboardData.length === 0) {
      return (
        <View className="items-center justify-center p-8">
          <Text className="text-center text-sm text-slate-400">
            Chưa có học viên nào trong bảng xếp hạng kỳ này.
          </Text>
        </View>
      );
    }
    return (
      <>
        <LeaderboardPodium top3={top3} onClick={handleItemClick} />
        <View className="flex-col">
          {rest.map((item) => {
            const isMe = !!item.isCurrentUser
              || (myRank && item.rank === myRank.rank);
            return (
              <LeaderboardList
                key={`${item.displayName}-${item.rank}`}
                item={item}
                isMe={isMe ?? false}
                onClick={handleItemClick}
              />
            );
          })}
        </View>
      </>
    );
  };

  return (
    <View className="flex-1 bg-slate-50">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 pb-2"
        style={{ paddingTop: insets.top }}
      >
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900">
          Bảng Xếp Hạng
        </Text>
        <Pressable
          onPress={handleRulesPress}
          className="rounded-full p-2 active:bg-slate-100"
          hitSlop={8}
        >
          <Info color="#64748B" width={20} height={20} />
        </Pressable>
      </View>

      {/* Tab Bar */}
      <LeaderboardTab period={period} setPeriod={setPeriod} />

      {/* Date Selector */}
      {period !== 'all_time' && (
        <LeaderboardDateSelector
          date={date}
          period={period}
          onChange={setDate}
        />
      )}

      {/* Scrollable Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View className="px-4 pb-40">
          {/* User Progress Card */}
          <View className="mt-4 rounded-2xl bg-white p-4 shadow-sm shadow-slate-200/50">
            {isLoadingProfile
              ? (
                  <View className="h-20 items-center justify-center">
                    <ActivityIndicator size="small" color="#1E40AF" />
                  </View>
                )
              : myRank
                ? (
                    <UserRankInfo myRank={myRank} variant="light" showRank />
                  )
                : (
                    <View className="h-20 items-center justify-center">
                      <Text className="text-sm text-slate-400">
                        Chưa có dữ liệu xếp hạng
                      </Text>
                    </View>
                  )}
          </View>

          {/* Leaderboard List */}
          <View className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm shadow-slate-200/50">
            {/* Header */}
            <View className="flex-row items-center justify-between bg-slate-50 px-4 py-3">
              <Text className="text-sm font-bold text-slate-800">
                Top 100
              </Text>
              <View className="flex-row items-center gap-1">
                <CrownFill color="#F59E0B" width={14} height={14} />
                <Text className="text-xs font-medium text-slate-500">
                  Vinh Danh
                </Text>
              </View>
            </View>

            {renderLeaderboardContent()}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      {!isLoading && myRank && myRank.rank > 100 && (
        <LeaderboardStickyBar myRank={myRank} showSticky={showSticky} />
      )}
    </View>
  );
}
