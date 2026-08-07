import * as React from 'react';

import { Text, View } from '@/components/ui';
import { ClipboardCheck, Clock } from '@/components/ui/icons';

type ExamInfoCardProps = {
  durationMinutes: number;
  questionCount: number;
};

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-row items-center px-4 py-4">
      <View className="mr-3 size-9 items-center justify-center rounded-full bg-[#dce9f5]">
        {icon}
      </View>
      <View>
        <Text className="text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
          {label}
        </Text>
        <Text className="mt-0.5 text-sm font-medium text-neutral-800 dark:text-white">
          {value}
        </Text>
      </View>
    </View>
  );
}

export function ExamInfoCard({ durationMinutes, questionCount }: ExamInfoCardProps) {
  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl bg-white dark:bg-neutral-800">
      <InfoRow
        icon={<Clock color="#2563EB" width={20} height={20} />}
        label="Thời gian"
        value={`${durationMinutes} phút`}
      />
      <View className="mx-4 h-px bg-neutral-100 dark:bg-neutral-700" />
      <InfoRow
        icon={<ClipboardCheck color="#2563EB" width={20} height={20} />}
        label="Số lượng câu hỏi"
        value={`${questionCount} câu hỏi`}
      />
    </View>
  );
}
