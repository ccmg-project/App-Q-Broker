import type { ImageSourcePropType } from 'react-native';
import type { TierConfigItem } from '../ranking-types';
import { Image, Text, View } from '@/components/ui';

type TierListSectionProps = {
  tiers: TierConfigItem[];
  currentTierCode?: string;
};

const tierImages: Record<number, ImageSourcePropType> = {
  1: require('../../../../assets/ranking/1.png'),
  2: require('../../../../assets/ranking/2.png'),
  3: require('../../../../assets/ranking/3.png'),
  4: require('../../../../assets/ranking/4.png'),
  5: require('../../../../assets/ranking/5.png'),
  6: require('../../../../assets/ranking/6.png'),
  7: require('../../../../assets/ranking/7.png'),
  8: require('../../../../assets/ranking/8.png'),
  9: require('../../../../assets/ranking/9.png'),
  10: require('../../../../assets/ranking/10.png'),
  11: require('../../../../assets/ranking/11.png'),
  12: require('../../../../assets/ranking/12.png'),
  13: require('../../../../assets/ranking/13.png'),
  14: require('../../../../assets/ranking/14.png'),
  15: require('../../../../assets/ranking/15.png'),
  16: require('../../../../assets/ranking/16.png'),
  17: require('../../../../assets/ranking/17.png'),
  18: require('../../../../assets/ranking/18.png'),
  19: require('../../../../assets/ranking/19.png'),
};

export const TierListSection: React.FC<TierListSectionProps> = ({
  tiers,
  currentTierCode,
}) => {
  const sortedTiers = [...tiers].sort((a, b) => a.order - b.order);

  const getTierImageIndex = (tier: TierConfigItem): number => {
    if (tier.code === 'legend')
      return 19;
    return tier.order;
  };

  return (
    <View className="flex-col gap-3 pb-8">
      {sortedTiers.map((tier) => {
        const isCurrent
          = currentTierCode
            && (tier.code === currentTierCode
              || tier.name.toLowerCase() === currentTierCode.toLowerCase());
        const imageIndex = getTierImageIndex(tier);
        const imageSource = tierImages[imageIndex];

        return (
          <View
            key={tier.code}
            className={`flex-row items-center rounded-xl border p-4 ${
              isCurrent
                ? 'border-amber-200 bg-amber-50'
                : 'border-neutral-100 bg-white'
            }`}
          >
            {imageSource && (
              <Image
                source={imageSource}
                className="h-14 w-14 rounded-lg"
                alt={tier.name}
              />
            )}

            <View className="ml-3 flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-sm font-semibold text-neutral-900">
                  {tier.name}
                </Text>
                {isCurrent && (
                  <View className="rounded-full bg-amber-400 px-2 py-0.5">
                    <Text className="text-xs font-bold text-white">Hiện tại</Text>
                  </View>
                )}
              </View>
              <Text className="mt-0.5 text-xs text-slate-400">
                Cấp bậc
                {' '}
                {tier.order}
              </Text>
            </View>

            <Text className="text-sm font-semibold text-slate-600">
              {tier.threshold >= 1000000
                ? `${(tier.threshold / 1000000).toFixed(1)}M`
                : tier.threshold >= 1000
                  ? `${(tier.threshold / 1000).toFixed(0)}K`
                  : tier.threshold.toLocaleString()}
              {' '}
              điểm
            </Text>
          </View>
        );
      })}
    </View>
  );
};
