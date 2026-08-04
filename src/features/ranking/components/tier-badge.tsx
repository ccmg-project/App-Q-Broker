import type { ImageSourcePropType } from 'react-native';
import { Image, View } from '@/components/ui';

const BRONZE_REGEX = /bronze_(\d+)/i;
const SILVER_REGEX = /silver_(\d+)/i;
const GOLD_REGEX = /gold_(\d+)/i;
const PLATINUM_REGEX = /platinum_(\d+)/i;
const DIAMOND_REGEX = /diamond_(\d+)/i;
const MASTER_REGEX = /master_(\d+)/i;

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

type TierBadgeProps = {
  tierName: string;
  size?: number;
  variant?: 'small' | 'medium' | 'large';
  absolute?: boolean;
};

export function getLocalizedTierNameWithLevel(tier: string): string {
  return tier || '';
}

export function getTierColor(tier: string) {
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
}

export function getTierImageIndex(tier: string): number {
  const clean = (tier || '').toLowerCase();

  if (clean.includes('bronze') || clean.includes('đồng') || clean.includes('dong')) {
    const match = tier.match(BRONZE_REGEX);
    if (match)
      return Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 1;
    if (clean.includes('ii'))
      return 2;
    if (clean.includes('iii'))
      return 3;
    return 1;
  }
  if (clean.includes('silver') || clean.includes('bạc') || clean.includes('bac')) {
    const match = tier.match(SILVER_REGEX);
    if (match)
      return 3 + Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 4;
    if (clean.includes('ii'))
      return 5;
    if (clean.includes('iii'))
      return 6;
    return 4;
  }
  if (clean.includes('gold') || clean.includes('vàng') || clean.includes('vang')) {
    const match = tier.match(GOLD_REGEX);
    if (match)
      return 6 + Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 7;
    if (clean.includes('ii'))
      return 8;
    if (clean.includes('iii'))
      return 9;
    return 7;
  }
  if (clean.includes('platinum') || clean.includes('bạch kim') || clean.includes('bach kim')) {
    const match = tier.match(PLATINUM_REGEX);
    if (match)
      return 9 + Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 10;
    if (clean.includes('ii'))
      return 11;
    if (clean.includes('iii'))
      return 12;
    return 10;
  }
  if (clean.includes('diamond') || clean.includes('kim cương') || clean.includes('kim cuong')) {
    const match = tier.match(DIAMOND_REGEX);
    if (match)
      return 12 + Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 13;
    if (clean.includes('ii'))
      return 14;
    if (clean.includes('iii'))
      return 15;
    return 13;
  }
  if (clean.includes('master') || clean.includes('cao thủ') || clean.includes('cao thu')) {
    const match = tier.match(MASTER_REGEX);
    if (match)
      return 15 + Number.parseInt(match[1], 10);
    if (clean.includes('i'))
      return 16;
    if (clean.includes('ii'))
      return 17;
    if (clean.includes('iii'))
      return 18;
    return 16;
  }
  if (clean.includes('legend') || clean.includes('huyền thoại') || clean.includes('huyen thoai')) {
    return 19;
  }
  return 1;
}

export function getTierImage(tier: string): ImageSourcePropType | null {
  const index = getTierImageIndex(tier);
  return tierImages[index] || null;
}

export const TierBadge: React.FC<TierBadgeProps> = ({
  tierName,
  size = 12,
  variant = 'medium',
  absolute = false,
}) => {
  const imageIndex = getTierImageIndex(tierName);
  const imageSource = tierImages[imageIndex];

  const sizeConfig = {
    small: { container: 12, image: 12 },
    medium: { container: 20, image: 20 },
    large: { container: 32, image: 32 },
  };

  const config = sizeConfig[variant];
  const finalSize = size || config.container;

  if (!imageSource)
    return null;

  if (absolute) {
    return (
      <View
        className="absolute z-10 rounded-full"
        style={{ bottom: -2, right: -4 }}
      >
        <Image
          source={imageSource}
          style={{ width: config.image, height: config.image }}
          alt={tierName}
        />
      </View>
    );
  }

  return (
    <View
      className="items-center justify-center rounded-full bg-white p-0.5 shadow-sm"
      style={{ width: finalSize, height: finalSize }}
    >
      <Image
        source={imageSource}
        style={{ width: config.image, height: config.image }}
        alt={tierName}
      />
    </View>
  );
};
