import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ActivityIndicator,
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { Book, Gamepad, Message, Play } from '@/components/ui/icons';

import { mockCourseContents, toTopicError, useTopic } from '@/lib/topics';
import { CourseContentView } from './components/course-content-view';
import { DevNoticeModal } from './components/dev-notice-modal';
import { HeroCard } from './components/hero-card';
import { MenuCard } from './components/menu-card';
import { PoweredByFooter } from './components/powered-by-footer';

export function TopicDetailScreen() {
  const { id, topicNumber: topicNumberParam } = useLocalSearchParams<{
    id: string;
    topicNumber?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [showDevNotice, setShowDevNotice] = React.useState(false);
  const [expandedSections, setExpandedSections] = React.useState<Record<number, boolean>>({});
  const [expandedSubsections, setExpandedSubsections] = React.useState<Record<string, boolean>>({});

  const topicId = id ?? '';
  const { data: topic, isLoading, isError, error } = useTopic(topicId);

  React.useEffect(() => {
    if (isError)
      console.error('[topic-detail] load topic failed', toTopicError(error));
  }, [isError, error]);

  const courseIndex = React.useMemo(() => {
    const parseIndex = (raw: unknown): number | null => {
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0)
        return null;
      return Math.min(Math.floor(n) - 1, mockCourseContents.length - 1);
    };
    return (
      parseIndex(topicNumberParam)
      ?? parseIndex(topic?.topicNumber)
      ?? parseIndex(topicId)
      ?? 0
    );
  }, [topicNumberParam, topic?.topicNumber, topicId]);

  const courseContent = mockCourseContents[courseIndex];
  const courseIndexParam = topicNumberParam ?? (topic?.topicNumber ? String(topic.topicNumber) : null);

  const headerTitle = topic?.topicName ?? 'Topic';

  const toggleSection = (sectionId: number) =>
    setExpandedSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));

  const toggleSubsection = (subId: string) =>
    setExpandedSubsections(prev => ({ ...prev, [subId]: !prev[subId] }));

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.navigate('/topics')} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text
          className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white"
          numberOfLines={1}
        >
          {headerTitle}
        </Text>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={() => router.navigate('/topics')} className="p-2" hitSlop={8}>
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {isLoading
          ? (
              <View className="flex h-[40vh] items-center justify-center">
                <ActivityIndicator />
              </View>
            )
          : isError
            ? (
                <View className="flex flex-col items-center justify-center px-4 py-16">
                  <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                    Failed to load topic details
                  </Text>
                </View>
              )
            : (
                <HeroCard imageUrl={topic?.imageUrl} title={topic?.topicName} />
              )}

        {/* Section label */}
        <View className="mx-4 mt-6 mb-3 flex-row items-center justify-between">
          <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            Choose a study mode
          </Text>
          <Pressable hitSlop={8}>
            <Text className="text-base text-neutral-400">ⓘ</Text>
          </Pressable>
        </View>

        <MenuCard
          icon={<Book color="#3B82F6" width={22} height={22} />}
          iconBg="#DBEAFE"
          title="Theory Lessons"
          subtitle="Study the detailed regulations and theory."
          onPress={() =>
            router.push({
              pathname: '/topics/lesson/[id]',
              params: {
                id: topicId || '1',
                topicNumber: courseIndexParam ?? String(courseIndex + 1),
              },
            })}
        />

        <MenuCard
          icon={<Message color="#F97316" width={22} height={22} />}
          iconBg="#FFEDD5"
          title="Practice Quiz"
          subtitle="Each practice session randomly picks 40 questions from this topic."
          onPress={() =>
            router.push({
              pathname: '/topics/practice/[id]',
              params: {
                id: topicId || '1',
                topicNumber: courseIndexParam ?? String(courseIndex + 1),
              },
            })}
        />

        <MenuCard
          icon={<Play color="#EF4444" width={22} height={22} />}
          iconBg="#FEE2E2"
          title="Video Lessons"
          subtitle="Engaging, in-depth video lessons from experts."
          onPress={() => setShowDevNotice(true)}
        />

        <MenuCard
          icon={<Gamepad color="#8B5CF6" width={22} height={22} />}
          iconBg="#EDE9FE"
          title="Interactive Lessons"
          subtitle="Active learning through fun interactive games."
          onPress={() => setShowDevNotice(true)}
        />

        {/* Topic content from mock data */}
        <View className="mx-4 mt-6 mb-3 flex-row items-center justify-between">
          <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            Topic Content
          </Text>
          <Text className="text-xs text-neutral-400">
            {`Topic ${courseIndexParam ?? courseIndex + 1}`}
          </Text>
        </View>

        <CourseContentView
          content={courseContent}
          expandedSections={expandedSections}
          expandedSubsections={expandedSubsections}
          onToggleSection={toggleSection}
          onToggleSubsection={toggleSubsection}
        />

        <PoweredByFooter className="mt-10 items-center" />
      </ScrollView>

      <DevNoticeModal
        visible={showDevNotice}
        onClose={() => setShowDevNotice(false)}
      />
    </View>
  );
}
