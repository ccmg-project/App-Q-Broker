import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';
import type { TxKeyPath } from '@/lib/i18n';

import * as React from 'react';
import { Dimensions } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';
import { Book, Bookmark, Clock, Crown, Document, XCircle } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

const { width } = Dimensions.get('window');
const GAP = 12;
const CARD_WIDTH = (width - 32 - GAP * 2) / 3;

type GridItem = {
  id: string;
  txKey: TxKeyPath;
  icon: ComponentType<SvgProps>;
  iconColor: string;
  tileBg: string;
};

const items: GridItem[] = [
  { id: '1', txKey: 'home.wrong-answers', icon: XCircle, iconColor: '#EF4444', tileBg: 'bg-red-500/15' },
  { id: '2', txKey: 'home.bookmark', icon: Bookmark, iconColor: '#2563EB', tileBg: 'bg-blue-500/15' },
  { id: '3', txKey: 'home.lesson', icon: Book, iconColor: '#DB2777', tileBg: 'bg-pink-500/15' },
  { id: '4', txKey: 'home.registration', icon: Document, iconColor: '#64748B', tileBg: 'bg-slate-500/15' },
  { id: '5', txKey: 'home.vip', icon: Crown, iconColor: '#F97316', tileBg: 'bg-orange-500/15' },
  { id: '6', txKey: 'home.history', icon: Clock, iconColor: '#F59E0B', tileBg: 'bg-amber-500/15' },
];

export function NavigationGrid() {
  return (
    <View className="mt-4 flex-row flex-wrap justify-between">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            style={{ width: CARD_WIDTH }}
            className="mb-3 items-center rounded-2xl bg-white py-3 shadow-sm dark:bg-neutral-800"
          >
            <View className={`mb-1.5 size-10 items-center justify-center rounded-xl ${item.tileBg}`}>
              <Icon color={item.iconColor} width={20} height={20} />
            </View>
            <Text className="text-center text-xs font-bold text-neutral-800 dark:text-white">
              {translate(item.txKey)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
