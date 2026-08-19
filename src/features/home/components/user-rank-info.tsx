import type { MyRankResponse } from '../ranking-types';
import { router } from 'expo-router';
import { Image, Pressable, Text, View } from '@/components/ui';
import { ArrowRight, Info, Star } from '@/components/ui/icons';
import {
  getLocalizedTierNameWithLevel,
  getTierColor,
} from '@/features/ranking';
import { TierBadge } from '@/features/ranking/components';
import { translate } from '@/lib/i18n';

const DEFAULT_AVATAR_URL = require('../../../../assets/user-default.png');

const TierNameBadge: React.FC<{ tier: string }> = ({ tier }) => {
  const colors = getTierColor(tier);
  return (
    <View
      className="rounded-sm px-1.5 py-0.5"
      style={{ backgroundColor: colors.bg }}
    >
      <Text className="text-[9px] font-bold" style={{ color: colors.text }}>
        {getLocalizedTierNameWithLevel(tier)}
      </Text>
    </View>
  );
};

// Resolve display name khi user ở chế độ ẩn danh: ưu tiên effectiveDisplayName,
// fallback sang key i18n `ranking.anonymous` nếu rỗng / là placeholder "Ẩn danh".
function resolveAnonymousName(privacy: MyRankResponse['privacy']): string {
  const display = privacy?.effectiveDisplayName;
  if (display && display !== 'Ẩn danh' && display !== 'Anonymous')
    return display;
  return translate('ranking.anonymous');
}

type UserRankInfoProps = {
  myRank: MyRankResponse;
  variant?: 'light' | 'dark';
  showProgress?: boolean;
  showArrow?: boolean;
  showRank?: boolean;
  showRulesLink?: boolean;
  showAccuracy?: boolean;
  onRulesClick?: () => void;
  avatarUrl?: string | number;
};

export function UserRankInfo({
  myRank,
  variant = 'light',
  showProgress = false,
  showArrow = false,
  showRank = true,
  showRulesLink = true,
  showAccuracy = true,
  onRulesClick,
  avatarUrl = DEFAULT_AVATAR_URL,
}: UserRankInfoProps) {
  const isDark = variant === 'dark';
  const isAnonymous = myRank.privacy?.isAnonymous === true;
  const displayAvatar = isAnonymous ? DEFAULT_AVATAR_URL : avatarUrl;

  const handleRulesClick = () => {
    if (onRulesClick) {
      onRulesClick();
    }
    else {
      router.push('/ranking-rules');
    }
  };

  const pointsNeededPrefix = translate('ranking.pointsNeededPrefix');
  const showAccuracyLine
    = showAccuracy
      && myRank.accuracyPercentage !== undefined
      && myRank.accuracyPercentage > 0;

  return (
    <View className="flex-col gap-3">
      <View className="flex-row items-center gap-3">
        <View className="relative">
          <Image
            source={typeof displayAvatar === 'string' ? { uri: displayAvatar } : displayAvatar}
            className="h-12 w-12 rounded-full border border-slate-100"
            alt="avatar"
          />
          <TierBadge tierName={myRank.tier} size={22} absolute />
        </View>
        <View className="min-w-0 flex-1">
          <View className="min-w-0 flex-row items-center gap-1.5">
            <Text
              numberOfLines={1}
              className={isDark ? 'text-sm font-bold text-white' : 'text-sm font-bold text-slate-900'}
            >
              {isAnonymous
                ? resolveAnonymousName(myRank.privacy)
                : translate('ranking.you')}
            </Text>
            <TierNameBadge tier={myRank.tier} />
          </View>
          {showRank && (
            <View className="mt-0.5 flex-row items-center">
              <Text className={isDark ? 'text-xs text-slate-400' : 'text-xs text-slate-500'}>
                {translate('ranking.currentRank')}
                {' '}
              </Text>
              <Text className={isDark ? 'text-xs font-bold text-amber-400' : 'text-xs font-bold text-slate-800'}>
                #
                {myRank.rank}
              </Text>
            </View>
          )}
          {showAccuracyLine && (
            <View className="mt-0.5 flex-row items-center">
              <Text className={isDark ? 'text-xs text-slate-400' : 'text-xs text-slate-500'}>
                {translate('ranking.accuracy')}
                :
                {' '}
              </Text>
              <Text className={isDark ? 'text-xs font-bold text-emerald-400' : 'text-xs font-bold text-emerald-600'}>
                {myRank.accuracyPercentage}
                %
              </Text>
            </View>
          )}
        </View>
        <Pressable
          onPress={() => router.push('/leaderboard')}
          className="shrink-0 flex-row items-end gap-1"
        >
          <View>
            <View className="flex-row items-center justify-end gap-0.5">
              <Star color={isDark ? '#FBBF24' : '#F59E0B'} width={12} height={12} />
              <Text
                className={isDark ? 'text-sm font-black text-white' : 'text-sm font-black text-slate-800'}
              >
                {myRank.point.toLocaleString()}
              </Text>
            </View>
            {!isDark && (
              <Text className="text-right text-[9px] font-medium text-slate-400">
                {translate('ranking.totalPoints')}
              </Text>
            )}
          </View>
          {showArrow && (
            <View className="size-6 items-center justify-center">
              <ArrowRight color="#94A3B8" width={16} height={16} />
            </View>
          )}
        </Pressable>
      </View>

      {showProgress && myRank.pointsNeeded > 0 && (
        <View className="mt-1 border-t border-slate-100 pt-2.5">
          <View className="mb-1.5 flex-row items-center justify-between gap-1">
            <View className="flex-1 flex-row items-center">
              <Text className="text-xs font-bold text-amber-600">
                +
                {myRank.pointsNeeded.toLocaleString()}
                {' '}
                Point
              </Text>
              <Text className="text-xs text-slate-500">
                {pointsNeededPrefix ? `${pointsNeededPrefix} ` : ' '}
                {translate('ranking.pointsNeededSuffix')}
              </Text>
            </View>
            {showRulesLink && (
              <Pressable
                onPress={handleRulesClick}
                className="flex-row items-center gap-0.5"
              >
                <Info color="#94A3B8" width={13} height={13} />
                <Text className="text-[11px] text-slate-400">{translate('ranking.rulesLink')}</Text>
              </Pressable>
            )}
          </View>
          <View className="relative h-1.5 w-full overflow-hidden rounded-sm bg-slate-100">
            <View
              className="h-full rounded-sm"
              style={{
                width: `${myRank.percentage}%`,
                backgroundColor: '#3B82F6',
              }}
            />
          </View>
          <View className="mt-1 flex-row items-center justify-between">
            <View className="flex-row items-center gap-1">
              <Text className="text-[9px] font-medium text-slate-400">{getLocalizedTierNameWithLevel(myRank.tier)}</Text>
            </View>
            <Text className="text-[9px] font-semibold text-slate-500">
              {myRank.percentage}
              %
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
