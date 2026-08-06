import type { CourseContent, CourseSection } from '@/lib/topics';

import { Pressable, Text, View } from '@/components/ui';
import { Chevron, Info } from '@/components/ui/icons';

import { ContentBlocks } from './content-body';
import { SubSectionRow } from './sub-section-row';

function SectionCard({
  section,
  expanded,
  expandedSubsections,
  onToggleSection,
  onToggleSubsection,
}: {
  section: CourseSection;
  expanded: boolean;
  expandedSubsections: Record<string, boolean>;
  onToggleSection: () => void;
  onToggleSubsection: (id: string) => void;
}) {
  const label = section.label ?? section.id.toString();
  return (
    <View className="mx-4 mb-3 overflow-hidden rounded-2xl dark:bg-blue-950">
      <Pressable
        onPress={onToggleSection}
        className="flex-row items-center gap-3 p-3"
      >
        <View className="size-8 items-center justify-center rounded-lg bg-blue-700">
          <Text className="text-xs font-bold text-white">{label}</Text>
        </View>
        <Text
          className="flex-1 text-xs font-bold text-blue-900 dark:text-blue-100"
          style={{ lineHeight: 16 }}
        >
          {section.title}
        </Text>
        <Chevron up={expanded} />
      </Pressable>
      {expanded && (
        <View className="pb-2">
          {section.subsections.map(sub => (
            <SubSectionRow
              key={sub.id}
              section={sub}
              expanded={!!expandedSubsections[sub.id]}
              onToggle={() => onToggleSubsection(sub.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export function CourseContentView({
  content,
  expandedSections,
  expandedSubsections,
  onToggleSection,
  onToggleSubsection,
}: {
  content: CourseContent | undefined;
  expandedSections: Record<number, boolean>;
  expandedSubsections: Record<string, boolean>;
  onToggleSection: (id: number) => void;
  onToggleSubsection: (id: string) => void;
}) {
  if (!content) {
    return (
      <View className="mx-4 flex flex-col items-center justify-center rounded-2xl bg-white p-6 dark:bg-neutral-800">
        <Info color="#9CA3AF" width={28} height={28} />
        <Text className="mt-3 text-base font-semibold text-neutral-700 dark:text-neutral-200">
          Nội dung đang cập nhật
        </Text>
        <Text className="mt-1 text-center text-xs text-neutral-500">
          Nội dung chuyên đề này sẽ được bổ sung trong thời gian tới.
        </Text>
      </View>
    );
  }

  return (
    <View className="pb-2">
      {content.sections.map(section => (
        <SectionCard
          key={section.id}
          section={section}
          expanded={!!expandedSections[section.id]}
          expandedSubsections={expandedSubsections}
          onToggleSection={() => onToggleSection(section.id)}
          onToggleSubsection={onToggleSubsection}
        />
      ))}
    </View>
  );
}

// Re-export để các file khác có thể dùng chung.
export { ContentBlocks };
