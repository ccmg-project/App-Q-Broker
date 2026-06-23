import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { ArrowUp } from '@/components/ui/icons';

import { ChapterHeader } from './components/chapter-header';
import { HeroImage } from './components/hero-image';
import { PoweredByFooter } from './components/powered-by-footer';
import { SubSectionRow } from './components/sub-section-row';
import { CHAPTERS } from './mock-data';

export function BaiHocLyThuyetScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const scrollRef = React.useRef<ScrollView>(null);

  const toggle = (id: string) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setShowScrollTop(e.nativeEvent.contentOffset.y > 300);
  };

  const scrollToTop = () =>
    scrollRef.current?.scrollTo({ y: 0, animated: true });

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable
          onPress={() =>
            router.navigate({
              pathname: '/chuyen-de/chi-tiet/[id]',
              params: { id: '1' },
            })}
          className="p-2"
          hitSlop={8}
        >
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Chuyên đề 1
        </Text>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable
            onPress={() =>
              router.navigate({
                pathname: '/chuyen-de/chi-tiet/[id]',
                params: { id: '1' },
              })}
            className="p-2"
            hitSlop={8}
          >
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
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

      {showScrollTop && (
        <Pressable
          onPress={scrollToTop}
          className="absolute right-5 size-12 items-center justify-center rounded-full bg-blue-600 shadow-lg"
          style={{ bottom: insets.bottom + 20 }}
          hitSlop={8}
        >
          <ArrowUp color="#fff" width={22} height={22} />
        </Pressable>
      )}
    </View>
  );
}
