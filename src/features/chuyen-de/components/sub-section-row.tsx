import type { SubSection } from '../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';

import { Chevron } from '@/components/ui/icons';
import { ContentBody } from './content-body';

export function SubSectionRow({
  section,
  expanded,
  onToggle,
}: {
  section: SubSection;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <View className="mx-4 mb-2 overflow-hidden rounded-xl bg-white shadow-sm dark:bg-neutral-800">
      <Pressable
        onPress={onToggle}
        className="flex-row items-center justify-between px-4 py-3"
      >
        <Text className="flex-1 pr-2 text-sm font-medium text-neutral-800 dark:text-neutral-100">
          {section.title}
        </Text>
        <Chevron up={expanded} />
      </Pressable>
      {expanded && <ContentBody items={section.content} />}
    </View>
  );
}
