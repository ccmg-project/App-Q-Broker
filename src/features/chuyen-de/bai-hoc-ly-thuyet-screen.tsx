import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';

import { ChapterHeader } from './components/chapter-header';
import { HeroImage } from './components/hero-image';
import { PoweredByFooter } from './components/powered-by-footer';
import { SubSectionRow } from './components/sub-section-row';
import { CHAPTERS } from './mock-data';

export function BaiHocLyThuyetScreen() {
  const router = useRouter();
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <SafeAreaView className="flex-1 bg-neutral-100 dark:bg-neutral-900" edges={['top']}>
      <FocusAwareStatusBar />

      {/* Header */}
      <View className="flex-row items-center bg-white px-4 py-3 dark:bg-neutral-800">
        <Pressable
          onPress={() =>
            router.navigate({
              pathname: '/chuyen-de-chi-tiet/[id]',
              params: { id: '1' },
            })}
          className="mr-2 p-1"
          hitSlop={8}
        >
          <Text className="text-xl text-blue-800 dark:text-blue-400">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-bold text-blue-900 dark:text-white">
          Chuyên đề 1
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <HeroImage />

        <View className="h-4" />

        {CHAPTERS.map(chapter => (
          <View key={chapter.id} className="mb-4">
            <ChapterHeader badge={chapter.badge} title={chapter.title} />
            {chapter.sections.map(section => (
              <SubSectionRow
                key={section.id}
                section={section}
                expanded={!!expanded[section.id]}
                onToggle={() => toggle(section.id)}
              />
            ))}
          </View>
        ))}

        <PoweredByFooter />
      </ScrollView>
    </SafeAreaView>
  );
}
