import type { LeaderboardItem } from '../ranking-types';
import { Image, Pressable, Text, View } from '@/components/ui';
import { CrownFill } from '@/components/ui/icons';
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
      avatarSize: 64,
      podiumHeight: 75,
      podiumBg: 'bg-yellow-400',
      podiumBorder: 'border-yellow-600',
      podiumText: 'text-yellow-800',
      crownColor: '#FCD34D',
      crownSize: 22,
      pointColor: 'text-amber-600',
      borderColor: '#FCD34D',
    },
    2: {
      avatarSize: 52,
      podiumHeight: 55,
      podiumBg: 'bg-slate-300',
      podiumBorder: 'border-slate-400',
      podiumText: 'text-slate-600',
      crownColor: '#CBD5E1',
      crownSize: 18,
      pointColor: 'text-slate-500',
      borderColor: '#CBD5E1',
    },
    3: {
      avatarSize: 52,
      podiumHeight: 42,
      podiumBg: 'bg-orange-300',
      podiumBorder: 'border-orange-600',
      podiumText: 'text-orange-800',
      crownColor: '#D97706',
      crownSize: 18,
      pointColor: 'text-orange-700',
      borderColor: '#FDBA74',
    },
  }[rank];

  const nameWidth = rank === 1 ? 'w-16' : 'w-14';

  return (
    <View className="flex-1 items-center">
      <View
        className="h-24 w-full flex-col items-center justify-end"
        style={{ height: rank === 1 ? 106 : 92 }}
      >
        <Pressable onTouchEnd={onClick} className="w-full items-center">
          <View className="mb-2 flex-col items-center">
            <View className="relative">
              <Image
                source={{
                  uri: item.isAnonymous
                    ? DEFAULT_AVATAR_URL
                    : item.avatar || DEFAULT_AVATAR_URL,
                }}
                className="rounded-full border-2"
                style={{
                  width: config.avatarSize,
                  height: config.avatarSize,
                  borderColor: config.borderColor,
                }}
                alt="avatar"
              />
              <TierBadge tierName={item.tier} size={20} absolute />
              <View
                className="absolute z-20 items-center justify-center"
                style={{
                  top: rank === 1 ? -22 : -18,
                  left: '50%',
                  transform: [{ translateX: rank === 1 ? -11 : -12 }],
                }}
              >
                <CrownFill
                  color={config.crownColor}
                  width={config.crownSize}
                  height={config.crownSize}
                />
              </View>
            </View>
          </View>
          <Text
            className={`text-xs font-bold text-slate-800 ${nameWidth}`}
            numberOfLines={1}
          >
            {item.displayName}
          </Text>
          <View className="mt-0.5 flex-row items-center gap-0.5">
            <Text className="text-xs">★</Text>
            <Text className={`text-xs font-black ${config.pointColor}`}>
              {item.point.toLocaleString()}
            </Text>
          </View>
        </Pressable>
      </View>
      <View
        className={`mt-3 flex-col items-center justify-center rounded-t-xl border ${config.podiumBg} ${config.podiumBorder}`}
        style={{
          height: config.podiumHeight,
          paddingVertical: rank === 1 ? 8 : 6,
          marginTop: 12,
          width: '100%',
        }}
      >
        <Text
          className={`font-black ${config.podiumText}`}
          style={{ fontSize: rank === 1 ? 24 : 20 }}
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
    <View className="flex-row items-end justify-center gap-2 border-b border-slate-200 bg-slate-100 px-4 pt-6 pb-3">
      {/* Rank 2 */}
      {top3[1] && (
        <PodiumItem
          item={top3[1]}
          rank={2}
          onClick={() => onClick?.(top3[1])}
        />
      )}

      {/* Rank 1 */}
      {top3[0] && (
        <View className="z-10 -mb-2">
          <PodiumItem
            item={top3[0]}
            rank={1}
            onClick={() => onClick?.(top3[0])}
          />
        </View>
      )}

      {/* Rank 3 */}
      {top3[2] && (
        <PodiumItem
          item={top3[2]}
          rank={3}
          onClick={() => onClick?.(top3[2])}
        />
      )}
    </View>
  );
};
