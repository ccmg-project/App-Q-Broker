import type { LearningStreakOverview, MyRankResponse } from './ranking-types';
import { useFocusEffect } from 'expo-router';

import { useCallback, useState } from 'react';
import { PoweredByFooter } from '@/components/powered-by-footer';
import { FocusAwareStatusBar, ScrollView, Text, View } from '@/components/ui';
import { BannerCarousel } from '@/features/home/components/banner-carousel';
import { DailyStreakBoard } from '@/features/home/components/daily-streak-board';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { UserRankInfo } from '@/features/home/components/user-rank-info';
import { authLog, useMe } from '@/lib/auth';
import { authStore } from '@/lib/auth/store';
import { BannerPosition } from '@/lib/banners';
import { translate } from '@/lib/i18n';
import { useMyRankingProfile } from '@/lib/ranking';
import { ExploreCourses } from './components/explore-courses';
import { HomeHeader } from './components/home-header';
import { HomeMenu } from './components/home-menu';
import { NavigationGrid } from './components/navigation-grid';

const mockStreak: LearningStreakOverview = {
  currentStreakDays: 5,
  todayCompleted: false,
  longestStreakDays: 12,
  nextMilestone: 7,
};

export function HomeScreen() {
  const [showMenu, setShowMenu] = useState(false);
  const user = authStore.use.user();
  const { refresh: refreshMe } = useMe();
  const { data: rankingProfile } = useMyRankingProfile();

  // Chỉ refresh khi tab Home được focus, không refresh mỗi lần re-render.
  useFocusEffect(
    useCallback(() => {
      authLog.debug('home', 'focus → refresh /v1/auth/me');
      void refreshMe();
    }, [refreshMe]),
  );

  // Transform API profile to MyRankResponse format
  const myRank: MyRankResponse | undefined = rankingProfile
    ? {
        rank: rankingProfile.rank?.rank ?? 0,
        point: rankingProfile.totalPoints,
        tier: rankingProfile.tier.name,
        pointsNeeded: rankingProfile.progressToNextTier.remaining,
        percentage: rankingProfile.progressToNextTier.required > 0
          ? Math.round((rankingProfile.progressToNextTier.current / rankingProfile.progressToNextTier.required) * 100)
          : 0,
      }
    : undefined;

  const userName = user?.name ?? translate('settings.guest');
  const avatar
    = user?.avatar
      ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <HomeHeader userName={userName} onMenuPress={() => setShowMenu(true)} />

      <View className="px-4 pt-2">
        <NotificationBanner />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4">
          <BannerCarousel position={BannerPosition.HOME} />

          <NavigationGrid />

          {/* UserRankInfo Component */}
          <View className="mx-0 my-2 rounded-lg border border-slate-50 bg-white p-4 shadow-sm">
            {myRank
              ? (
                  <UserRankInfo
                    myRank={myRank}
                    variant="light"
                    showProgress={true}
                    showArrow={true}
                    showRank={true}
                    showRulesLink={true}
                    avatarUrl={avatar}
                  />
                )
              : (
                  <View className="h-20 items-center justify-center">
                    <Text className="text-sm text-slate-400">
                      Chưa có dữ liệu xếp hạng
                    </Text>
                  </View>
                )}
          </View>

          {/* DailyStreakBoard Component */}
          <DailyStreakBoard streak={mockStreak} loading={false} />

          <ExploreCourses />

          <PoweredByFooter className="items-center pb-6" />
        </View>
      </ScrollView>

      <HomeMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        userName={userName}
        avatar={avatar}
      />
    </View>
  );
}
