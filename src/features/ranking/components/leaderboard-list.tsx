import type { LeaderboardItem } from '../ranking-types';
import { Image, Pressable, Text, View } from '@/components/ui';
import { Star } from '@/components/ui/icons';
import {
  getLocalizedTierNameWithLevel,
  getTierColor,
  TierBadge,
} from './tier-badge';

const DEFAULT_AVATAR_URL
  = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

type LeaderboardListProps = {
  item: LeaderboardItem;
  isMe: boolean;
  onClick?: (item: LeaderboardItem) => void;
};

export const LeaderboardList: React.FC<LeaderboardListProps> = ({
  item,
  isMe,
  onClick,
}) => {
  const colors = getTierColor(item.tier);

  return (
    <Pressable
      onPress={() => onClick?.(item)}
      className={`flex-row items-center gap-3 border-b border-slate-50 px-4 py-3 ${isMe ? 'bg-blue-50' : 'bg-transparent'}`}
    >
      {/* Rank Column */}
      <View className="w-8 shrink-0 items-center">
        <Text className="text-sm font-bold text-slate-500">
          #
          {item.rank}
        </Text>
      </View>

      {/* Avatar Column */}
      <View className="relative shrink-0">
        <Image
          source={
            item.isAnonymous
              ? { uri: DEFAULT_AVATAR_URL }
              : { uri: item.avatar || DEFAULT_AVATAR_URL }
          }
          className="h-11 w-11 rounded-full border border-slate-100"
          alt="avatar"
        />
        <TierBadge tierName={item.tier} size={12} absolute />
      </View>

      {/* Name & Tier Info */}
      <View className="min-w-0 flex-1">
        <Text
          className={`text-sm font-bold ${isMe ? 'text-blue-900' : 'text-slate-800'}`}
          numberOfLines={1}
        >
          {item.displayName}
          {' '}
          {isMe && '(Bạn)'}
        </Text>
        <View className="mt-1 flex-row items-center gap-1.5">
          <View
            className="rounded-sm px-1.5 py-0.5"
            style={{ backgroundColor: colors.bg }}
          >
            <Text
              className="text-[9px] font-bold"
              style={{ color: colors.text }}
            >
              {getLocalizedTierNameWithLevel(item.tier)}
            </Text>
          </View>
        </View>
      </View>

      {/* Points Column */}
      <View className="shrink-0 items-end">
        <View className="flex-row items-center gap-0.5">
          <Star color="#F59E0B" width={12} height={12} />
          <Text className="text-sm font-black text-slate-800">
            {item.point.toLocaleString()}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};
