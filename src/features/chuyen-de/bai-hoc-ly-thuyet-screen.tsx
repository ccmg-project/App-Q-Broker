import { useRouter } from 'expo-router';
import * as React from 'react';
import { ImageBackground, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';

// ─── Types ───────────────────────────────────────────────────────────────────

type ContentItem = { type: 'text' | 'bullet'; text: string };

type SubSection = {
  id: string;
  title: string;
  content: ContentItem[];
};

type Chapter = {
  id: string;
  badge: string;
  title: string;
  sections: SubSection[];
};

// ─── Mock data ────────────────────────────────────────────────────────────────

const CHAPTERS: Chapter[] = [
  {
    id: 'I',
    badge: 'I',
    title: 'CHƯƠNG MỞ ĐẦU - GIẢI THÍCH TỪ NGỮ',
    sections: [
      {
        id: 'I-1',
        title: 'Khái niệm kinh doanh bất động sản',
        content: [
          {
            type: 'text',
            text: 'Kinh doanh bất động sản là hoạt động nhằm mục đích sinh lợi thông qua việc đầu tư vốn để thực hiện các hoạt động như mua bán, chuyển nhượng, cho thuê, cho thuê mua bất động sản hoặc cung cấp dịch vụ bất động sản.',
          },
        ],
      },
      {
        id: 'I-2',
        title: 'Các khái niệm liên quan',
        content: [
          { type: 'bullet', text: 'Kinh doanh dịch vụ bất động sản: Bao gồm kinh doanh các dịch vụ: sàn giao dịch bất động sản, môi giới bất động sản, tư vấn bất động sản, quản lý bất động sản.' },
          { type: 'bullet', text: 'Dự án bất động sản: Dự án đầu tư xây dựng công trình để kinh doanh nhà ở, công trình xây dựng, quyền sử dụng đất đã có hạ tầng kỹ thuật được cơ quan nhà nước có thẩm quyền chấp thuận theo quy định của pháp luật.' },
          { type: 'bullet', text: 'Nhà ở, công trình xây dựng có sẵn: Nhà ở, công trình xây dựng đã hoàn thành việc xây dựng và đưa vào sử dụng.' },
        ],
      },
    ],
  },
  {
    id: 'A',
    badge: 'A',
    title: 'CÁC QUY ĐỊNH PHÁP LUẬT VỀ ĐIỀU KIỆN ĐỐI VỚI TỔ CHỨC, CÁ NHÂN KHI KINH DOANH BẤT ĐỘNG SẢN',
    sections: [
      {
        id: 'A-1',
        title: 'Điều 9 — Điều kiện đối với tổ chức, cá nhân khi kinh doanh bất động sản',
        content: [
          { type: 'text', text: 'Tổ chức, cá nhân kinh doanh bất động sản phải thành lập doanh nghiệp hoặc hợp tác xã, có vốn pháp định không thấp hơn mức vốn pháp định theo quy định của Chính phủ và phải công khai trên trang thông tin điện tử của doanh nghiệp, hợp tác xã.' },
        ],
      },
    ],
  },
  {
    id: 'B',
    badge: 'B',
    title: 'CÁC QUY ĐỊNH PHÁP LUẬT VỀ ĐIỀU KIỆN CÁC LOẠI BẤT ĐỘNG SẢN, DỰ ÁN BẤT ĐỘNG SẢN ĐƯA VÀO KINH DOANH',
    sections: [
      {
        id: 'B-1',
        title: 'Điều 5 — Các loại bất động sản, dự án bất động sản đưa vào kinh doanh',
        content: [
          { type: 'text', text: 'Các loại bất động sản đưa vào kinh doanh theo quy định của Luật này bao gồm nhà ở, công trình xây dựng và quyền sử dụng đất theo quy định của pháp luật về đất đai.' },
        ],
      },
      {
        id: 'B-2',
        title: 'Điều 14 — Điều kiện của nhà ở, công trình xây dựng đưa vào kinh doanh',
        content: [
          { type: 'bullet', text: 'Có đăng ký quyền sở hữu nhà ở, công trình xây dựng gắn với quyền sử dụng đất trong Giấy chứng nhận theo quy định của pháp luật về đất đai.' },
          { type: 'bullet', text: 'Không có tranh chấp về quyền sử dụng đất, quyền sở hữu nhà ở, công trình xây dựng.' },
          { type: 'bullet', text: 'Không bị kê biên để bảo đảm thi hành án theo quy định của pháp luật thi hành án dân sự.' },
        ],
      },
    ],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ChevronIcon({ up }: { up: boolean }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d={up ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6'}
        stroke="#9CA3AF"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChapterHeader({ badge, title }: { badge: string; title: string }) {
  return (
    <View className="mx-4 mb-2 flex-row items-center gap-3 rounded-xl bg-blue-50 p-3 dark:bg-blue-950">
      <View className="size-8 items-center justify-center rounded-lg bg-blue-700">
        <Text className="text-xs font-bold text-white">{badge}</Text>
      </View>
      <Text className="flex-1 text-xs font-bold text-blue-900 dark:text-blue-100" style={{ lineHeight: 16 }}>
        {title}
      </Text>
    </View>
  );
}

function ContentBody({ items }: { items: ContentItem[] }) {
  return (
    <View className="px-4 pt-2 pb-4">
      {items.map((item, idx) =>
        item.type === 'bullet'
          ? (
              <View key={idx} className="mb-2 flex-row">
                <Text className="mr-2 text-sm text-neutral-700 dark:text-neutral-300">•</Text>
                <Text className="flex-1 text-sm/5 text-neutral-700 dark:text-neutral-300">{item.text}</Text>
              </View>
            )
          : (
              <Text key={idx} className="text-sm/5 text-neutral-700 dark:text-neutral-300">{item.text}</Text>
            ),
      )}
    </View>
  );
}

function SubSectionRow({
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
        <ChevronIcon up={expanded} />
      </Pressable>
      {expanded && <ContentBody items={section.content} />}
    </View>
  );
}

function HeroImage() {
  const { width } = useWindowDimensions();

  return (
    <ImageBackground
      source={require('@/assets/courses/course-1.jpg')}
      style={{ width, height: width * 0.52 }}
      resizeMode="cover"
    >
      <View className="absolute inset-x-0 bottom-0 px-4 pb-4">
        <Text className="font-bold text-white" style={{ fontSize: 16, lineHeight: 22 }}>
          Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản
        </Text>
      </View>
    </ImageBackground>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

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

        {/* Footer */}
        <View className="mt-8 items-center pb-2">
          <Text className="tracking-widest text-neutral-400 uppercase" style={{ fontSize: 9 }}>
            Powered by
            {' '}
            <Text className="font-bold text-neutral-500" style={{ fontSize: 9 }}>AUTOMATIONLAND.VN</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
