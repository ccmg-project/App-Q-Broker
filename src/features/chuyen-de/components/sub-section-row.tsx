import type { SubSection } from '@/lib/topics';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';

import { Chevron } from '@/components/ui/icons';
import { ContentBlocks } from './content-body';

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
    <View className="mx-4 mb-2 overflow-hidden rounded-xl bg-[#F8FAFC] shadow-sm dark:bg-neutral-800">
      <Pressable
        onPress={onToggle}
        className="flex-row items-center justify-between bg-[#eff5f8] px-4 py-3"
      >
        <Text className="flex-1 pr-2 text-sm font-medium text-neutral-800 dark:text-neutral-100">
          {section.title}
        </Text>
        <Chevron up={expanded} />
      </Pressable>
      {expanded && <ContentBlocks items={section.content} />}
    </View>
  );
}
