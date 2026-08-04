import type { LeaderboardItem } from '../ranking-types';
import { Image, Pressable, Text, View } from '@/components/ui';
import { CrownBronze, CrownGold, CrownSliver } from '@/components/ui/icons';
import { TierBadge } from './tier-badge';

const DEFAULT_AVATAR_URL
  = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

type LeaderboardPodiumProps = {
  top3: LeaderboardItem[];
  onClick?: (item: LeaderboardItem) => void;
};

const PodiumItem: React.FC<{
  item: LeaderboardItem;
  rank: 1 | 2 | 3;
  onClick?: () => void;
}> = ({ item, rank, onClick }) => {
  const config = {
    1: {
      avatarSize: 70,
      podiumHeight: 88,
      crownSize: 34,
      accentColor: '#F59E0B',
      borderColor: '#FCD34D',
      glowColor: '#FEF3C7',
      surfaceColor: '#FFFBEB',
      pointColor: '#B45309',
      rankColor: '#92400E',
    },
    2: {
      avatarSize: 58,
      podiumHeight: 68,
      crownSize: 28,
      accentColor: '#94A3B8',
      borderColor: '#CBD5E1',
      glowColor: '#F1F5F9',
      surfaceColor: '#F8FAFC',
      pointColor: '#475569',
      rankColor: '#334155',
    },
    3: {
      avatarSize: 58,
      podiumHeight: 54,
      crownSize: 28,
      accentColor: '#F97316',
      borderColor: '#FDBA74',
      glowColor: '#FFEDD5',
      surfaceColor: '#FFF7ED',
      pointColor: '#C2410C',
      rankColor: '#9A3412',
    },
  }[rank];

  const CrownIcon = rank === 1 ? CrownGold : rank === 2 ? CrownSliver : CrownBronze;

  return (
    <View className="items-center self-stretch">
      <View className="h-32 w-full items-center justify-end">
        <Pressable
          onPress={onClick}
          className="w-full items-center active:opacity-70"
        >
          <View
            className="relative items-center justify-center"
            style={{
              width: config.avatarSize + 10,
              height: config.avatarSize + 10,
            }}
          >
            <View
              className="absolute z-0 items-center justify-center"
              style={{
                top: rank === 1 ? -15 : -12,
                left: '50%',
                transform: [
                  { translateX: rank === 1 ? 6 : 6 },
                  { rotate: '28deg' },
                ],
              }}
            >
              <CrownIcon width={config.crownSize} height={config.crownSize} />
            </View>
            <View
              className="z-10 items-center justify-center rounded-full border"
              style={{
                width: config.avatarSize + 10,
                height: config.avatarSize + 10,
                borderColor: config.borderColor,
                backgroundColor: config.glowColor,
                shadowColor: config.accentColor,
                shadowOffset: { width: 0, height: 5 },
                shadowOpacity: rank === 1 ? 0.2 : 0.1,
                shadowRadius: rank === 1 ? 10 : 6,
                elevation: rank === 1 ? 5 : 2,
              }}
            >
              <Image
                source={{
                  uri: item.isAnonymous
                    ? DEFAULT_AVATAR_URL
                    : item.avatar || DEFAULT_AVATAR_URL,
                }}
                className="z-20 rounded-full"
                style={{
                  width: config.avatarSize,
                  height: config.avatarSize,
                  borderColor: '#FFFFFF',
                  borderWidth: 3,
                }}
                alt="avatar"
              />
              <TierBadge tierName={item.tier} size={20} absolute />
            </View>
          </View>

          <Text
            className="mt-2 w-full px-1 text-center text-xs font-bold text-slate-800"
            numberOfLines={1}
          >
            {item.displayName}
          </Text>
          <View
            className="mt-1 flex-row items-center rounded-full border px-2 py-0.5"
            style={{
              borderColor: config.borderColor,
              backgroundColor: config.surfaceColor,
            }}
          >
            <Text style={{ color: config.accentColor, fontSize: 10 }}>★</Text>
            <Text
              className="ml-1 text-xs font-black"
              style={{ color: config.pointColor }}
            >
              {item.point.toLocaleString()}
            </Text>
          </View>
        </Pressable>
      </View>

      <View
        className="mt-3 w-full items-center justify-center overflow-hidden rounded-t-2xl border"
        style={{
          height: config.podiumHeight,
          borderColor: config.borderColor,
          backgroundColor: config.surfaceColor,
        }}
      >
        <View
          className="absolute top-0 h-1 rounded-full"
          style={{
            left: 14,
            right: 14,
            backgroundColor: config.accentColor,
          }}
        />
        <View
          className="absolute -right-5 -bottom-6 rounded-full border"
          style={{
            width: 58,
            height: 58,
            borderColor: config.borderColor,
            opacity: 0.45,
          }}
        />
        <Text
          className="text-[9px] font-bold tracking-[2px]"
          style={{ color: config.accentColor }}
        >
          TOP
        </Text>
        <Text
          className="leading-none font-black"
          style={{
            color: config.rankColor,
            fontSize: rank === 1 ? 24 : 20,
          }}
        >
          {rank}
        </Text>
      </View>
    </View>
  );
};

export const LeaderboardPodium: React.FC<LeaderboardPodiumProps> = ({
  top3,
  onClick,
}) => {
  if (top3.length === 0)
    return null;

  return (
    <View className="relative overflow-hidden border-b border-slate-200 bg-white px-3 pt-7">
      <View className="flex-row items-end">
        {/* Rank 2 */}
        <View className="flex-1 px-1">
          {top3[1] && (
            <PodiumItem
              item={top3[1]}
              rank={2}
              onClick={() => onClick?.(top3[1])}
            />
          )}
        </View>

        {/* Rank 1 - taller, centered */}
        <View className="z-10 flex-1 px-1 pb-0">
          {top3[0] && (
            <View className="pb-0">
              <PodiumItem
                item={top3[0]}
                rank={1}
                onClick={() => onClick?.(top3[0])}
              />
            </View>
          )}
        </View>

        {/* Rank 3 */}
        <View className="flex-1 px-1">
          {top3[2] && (
            <PodiumItem
              item={top3[2]}
              rank={3}
              onClick={() => onClick?.(top3[2])}
            />
          )}
        </View>
      </View>
    </View>
  );
};
