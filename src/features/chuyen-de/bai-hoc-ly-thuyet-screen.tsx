import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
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

import { mockCourseContents, toTopicError, useTopic } from '@/lib/topics';
import { ChapterHeader } from './components/chapter-header';
import { HeroImage } from './components/hero-image';
import { PoweredByFooter } from './components/powered-by-footer';
import { SubSectionRow } from './components/sub-section-row';

export function BaiHocLyThuyetScreen() {
  const { id, topicNumber: topicNumberParam } = useLocalSearchParams<{
    id: string;
    topicNumber?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const scrollRef = React.useRef<ScrollView>(null);

  const topicId = id ?? '';
  const { data: topic, isError, error } = useTopic(topicId);

  React.useEffect(() => {
    if (isError)
      console.error('[bai-hoc-ly-thuyet] load topic failed', toTopicError(error));
  }, [isError, error]);

  // Lấy đúng nội dung chuyên đề từ mockCourseContents.
  // Ưu tiên `topicNumber` từ params (đáng tin nhất), rồi `topic.topicNumber`,
  // rồi parse từ topicId, cuối cùng fallback index 0.
  const { courseContent, displayedTopicNumber } = React.useMemo(() => {
    const parseNumber = (raw: unknown): number | null => {
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0)
        return null;
      return Math.floor(n);
    };
    const topicNumber
      = parseNumber(topicNumberParam)
        ?? parseNumber(topic?.topicNumber)
        ?? parseNumber(topicId)
        ?? 1;
    const safeTopicNumber = Math.min(topicNumber, mockCourseContents.length);
    return {
      courseContent: mockCourseContents[safeTopicNumber - 1],
      displayedTopicNumber: String(safeTopicNumber),
    };
  }, [topicNumberParam, topic?.topicNumber, topicId]);

  const toggle = (key: string) =>
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setShowScrollTop(e.nativeEvent.contentOffset.y > 300);
  };

  const scrollToTop = () =>
    scrollRef.current?.scrollTo({ y: 0, animated: true });

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.navigate({
      pathname: '/chuyen-de/chi-tiet/[id]',
      params: { id: topicId || '1', topicNumber: displayedTopicNumber },
    });
  };

  const closeToDetail = () =>
    router.navigate({
      pathname: '/chuyen-de/chi-tiet/[id]',
      params: { id: topicId || '1', topicNumber: displayedTopicNumber },
    });

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={goBack} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white" numberOfLines={1}>
          {topic?.topicName ?? `Chuyên đề ${displayedTopicNumber}`}
        </Text>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={closeToDetail} className="p-2" hitSlop={8}>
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
        <HeroImage imageUrl={topic?.imageUrl} title={topic?.topicName} />

        <View className="h-4" />

        {courseContent?.sections.map(section => (
          <View key={section.id} className="mb-4">
            <ChapterHeader badge={section.label ?? String(section.id)} title={section.title} />
            {section.subsections.map(sub => (
              <SubSectionRow
                key={sub.id}
                section={sub}
                expanded={!!expanded[sub.id]}
                onToggle={() => toggle(sub.id)}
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
