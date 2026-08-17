import type { IconName } from 'react-native-remix-icon';
import type { EthicsTargetGroup } from '../types';
import * as React from 'react';

import { Pressable, View } from 'react-native';
import Icon from 'react-native-remix-icon';
import { Text } from '@/components/ui/text';

import { translate } from '@/lib/i18n';

type DocumentHeaderProps = {
  currentTargetGroup: EthicsTargetGroup;
  onTargetGroupChange: (group: EthicsTargetGroup) => void;
};

const TABS: { value: EthicsTargetGroup; iconName: string; label: string }[] = [
  { value: 'foreword', iconName: 'book-open-line', label: 'ethics.groups.foreword' },
  { value: 'broker', iconName: 'user-line', label: 'ethics.groups.broker' },
  { value: 'agency', iconName: 'building-2-line', label: 'ethics.groups.agency' },
];

/**
 * Thanh điều hướng chọn đối tượng áp dụng bộ quy tắc đạo đức dạng tab ngang.
 */
export const DocumentHeader: React.FC<DocumentHeaderProps> = ({
  currentTargetGroup,
  onTargetGroupChange,
}) => {
  return (
    <View className="h-[42px] flex-row items-center justify-between border-b border-gray-200 bg-white px-1 shadow-sm">
      {TABS.map((tab) => {
        const isActive = currentTargetGroup === tab.value;
        return (
          <Pressable
            key={tab.value}
            onPress={() => onTargetGroupChange(tab.value)}
            className={`h-full w-1/3 flex-row items-center justify-center gap-1 border-b-2 px-0.5 ${
              isActive ? 'border-emerald-600' : 'border-transparent'
            }`}
          >
            <Icon name={tab.iconName as IconName} size={14} color={isActive ? '#065f46' : '#9ca3af'} />
            <Text
              className={`text-[10.5px] font-bold whitespace-nowrap uppercase ${
                isActive ? 'text-emerald-800' : 'text-gray-400'
              }`}
            >
              {translate(tab.label as any)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
