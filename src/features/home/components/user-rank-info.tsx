import type { MyRankResponse } from '../ranking-types';
import { translate } from '@/lib/i18n';
import { Image, Pressable, Text, View } from '@/components/ui';
import { ArrowRight, Info, Star } from '@/components/ui/icons';
import { router } from 'expo-router';

const DEFAULT_AVATAR_URL =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

export const getTierColor = (tier: string) => {
  const clean = (tier || '').toLowerCase();
  if (clean.includes('bronze') || clean.includes('đồng') || clean.includes('dong'))
    return { text: '#9A3412', bg: '#FFEDD5' };
  if (clean.includes('silver') || clean.includes('bạc') || clean.includes('bac'))
    return { text: '#475569', bg: '#F1F5F9' };
  if (clean.includes('gold') || clean.includes('vàng') || clean.includes('vang'))
    return { text: '#CA8A04', bg: '#FEF9C3' };
  if (clean.includes('platinum') || clean.includes('bạch kim') || clean.includes('bach kim'))
    return { text: '#1D4ED8', bg: '#DBEAFE' };
  if (clean.includes('diamond') || clean.includes('kim cương') || clean.includes('kim cuong'))
    return { text: '#6D28D9', bg: '#EDE9FE' };
  if (clean.includes('master') || clean.includes('cao thủ') || clean.includes('cao thu'))
    return { text: '#E11D48', bg: '#FFE4E6' };
  if (clean.includes('legend') || clean.includes('huyền thoại') || clean.includes('huyen thoai'))
    return { text: '#0891B2', bg: '#ECFEFF' };
  return { text: '#1E293B', bg: '#F8FAFC' };
};

type TierName = string;
export const getLocalizedTierName = (tier: TierName): string => {
  const clean = (tier || '').toLowerCase();
  if (clean.includes('bronze') || clean.includes('đồng') || clean.includes('dong')) return 'Đồng';
  if (clean.includes('silver') || clean.includes('bạc') || clean.includes('bac')) return 'Bạc';
  if (clean.includes('gold') || clean.includes('vàng') || clean.includes('vang')) return 'Vàng';
  if (clean.includes('platinum') || clean.includes('bạch kim') || clean.includes('bach kim')) return 'Bạch Kim';
  if (clean.includes('diamond') || clean.includes('kim cương') || clean.includes('kim cuong')) return 'Kim Cương';
  if (clean.includes('master') || clean.includes('cao thủ') || clean.includes('cao thu')) return 'Cao Thủ';
  if (clean.includes('legend') || clean.includes('huyền thoại') || clean.includes('huyen thoai')) return 'Huyền Thoại';
  return tier;
};

interface UserRankInfoProps {
  myRank: MyRankResponse;
  variant?: 'light' | 'dark';
  showProgress?: boolean;
  showArrow?: boolean;
  showRank?: boolean;
  showRulesLink?: boolean;
  onRulesClick?: () => void;
  avatarUrl?: string;
}

export function UserRankInfo({
  myRank,
  variant = 'light',
  showProgress = false,
  showArrow = false,
  showRank = true,
  showRulesLink = true,
  onRulesClick,
  avatarUrl = DEFAULT_AVATAR_URL,
}: UserRankInfoProps) {
  const isDark = variant === 'dark';
  const colors = getTierColor(myRank.tier);
  const isAnonymous = myRank.privacy?.isAnonymous === true;
  const displayAvatar = isAnonymous ? DEFAULT_AVATAR_URL : avatarUrl;

  const handleRulesClick = () => {
    if (onRulesClick) {
      onRulesClick();
    } else {
      router.push('/ranking-rules');
    }
  };

  return (
    <View style={{ flexDirection: 'column', gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: displayAvatar }}
            style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: '#F1F5F9' }}
            alt="avatar"
          />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minWidth: 0 }}>
            <Text
              numberOfLines={1}
              style={{
                fontWeight: 'bold',
                fontSize: 14,
                color: isDark ? '#FFFFFF' : '#0F172A',
              }}
            >
              {isAnonymous
                ? myRank.privacy?.effectiveDisplayName ?? translate('ranking.youAnonymous')
                : translate('ranking.you')}
            </Text>
            <View
              style={{
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 4,
                backgroundColor: colors.bg,
              }}
            >
              <Text
                style={{
                  color: colors.text,
                  fontWeight: 'bold',
                  fontSize: 9,
                }}
              >
                {getLocalizedTierName(myRank.tier)}
              </Text>
            </View>
          </View>
          {showRank && (
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
              <Text
                style={{
                  fontSize: 12,
                  color: isDark ? '#94A3B8' : '#64748B',
                }}
              >
                {translate('ranking.currentRank')}{' '}
              </Text>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  color: isDark ? '#FBBF24' : '#1E293B',
                }}
              >
                #{myRank.rank}
              </Text>
            </View>
          )}
        </View>
        <Pressable onPress={() => router.push('/leaderboard')} style={{ alignItems: 'flex-end', flexShrink: 0, flexDirection: 'row', gap: 4 }}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
              <Star color={isDark ? '#FBBF24' : '#F59E0B'} width={12} height={12} />
              <Text
                style={{
                  fontWeight: '900',
                  fontSize: 14,
                  color: isDark ? '#FFFFFF' : '#1E293B',
                }}
              >
                {myRank.point.toLocaleString()}
              </Text>
            </View>
            {!isDark && (
              <Text style={{ fontSize: 9, color: '#94A3B8', fontWeight: '500', textAlign: 'right' }}>
                {translate('ranking.totalPoints')}
              </Text>
            )}
          </View>
          {showArrow && (
            <ArrowRight color="#94A3B8" width={16} height={16} />
          )}
        </Pressable>
      </View>

      {showProgress && myRank.pointsNeeded > 0 && (
        <View style={{ marginTop: 4, borderTopWidth: 1, borderTopColor: '#F8FAFC', paddingTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4, marginBottom: 6 }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontWeight: 'bold', fontSize: 12, color: '#D97706' }}>
                +{myRank.pointsNeeded.toLocaleString()} Point
              </Text>
              <Text style={{ fontSize: 12, color: '#64748B' }}>
                {' '}{translate('ranking.pointsNeededSuffix')}
              </Text>
            </View>
            {showRulesLink && (
              <Pressable
                onPress={handleRulesClick}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}
              >
                <Info color="#94A3B8" width={13} height={13} />
                <Text style={{ fontSize: 11, color: '#94A3B8' }}>{translate('ranking.rulesLink')}</Text>
              </Pressable>
            )}
          </View>
          <View style={{ width: '100%', height: 6, borderRadius: 3, backgroundColor: '#F1F5F9', overflow: 'hidden', position: 'relative' }}>
            <View
              style={{
                height: '100%',
                borderRadius: 3,
                width: `${myRank.percentage}%`,
                backgroundColor: '#3B82F6',
              }}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <Text style={{ fontSize: 9, color: '#94A3B8', fontWeight: '500' }}>{getLocalizedTierName(myRank.tier)}</Text>
            <Text style={{ fontSize: 9, color: '#64748B', fontWeight: '600' }}>
              {myRank.percentage}%
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
