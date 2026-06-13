import * as React from 'react';

import { Text, View } from '@/components/ui';

type CertificateCardProps = {
  examTitle: string;
  correctCount: number;
  totalCount: number;
  elapsedDisplay: string;
  isPassed: boolean;
  dateStr: string;
};

export function CertificateCard({
  examTitle,
  correctCount,
  totalCount,
  elapsedDisplay,
  isPassed,
  dateStr,
}: CertificateCardProps) {
  return (
    <View
      className="overflow-hidden rounded-3xl bg-white dark:bg-neutral-800"
      style={{ shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 }}
    >
      {/* Pink top band */}
      <View className="h-20 items-center justify-end bg-[#f8e8ee] pb-2">
        <Text className="text-2xl">🏆</Text>
      </View>

      <View className="items-center px-6 pb-6">
        {/* Avatar */}
        <View className="-mt-8 mb-3 size-16 items-center justify-center overflow-hidden rounded-full border-4 border-[#4caf9e] bg-[#dce9f5]">
          <Text className="text-2xl">👤</Text>
        </View>

        {/* Name + verified */}
        <View className="mb-1 flex-row items-center gap-1">
          <Text className="text-lg font-bold text-neutral-900 dark:text-white">Học viên</Text>
          <Text className="text-base text-blue-500">✔</Text>
        </View>

        <Text className="mb-6 text-xs font-semibold tracking-widest text-neutral-400 uppercase">
          Level: Bronze
        </Text>

        {/* Achievement */}
        <Text className="mb-2 text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
          Thành tích
        </Text>
        <Text className="mb-6 text-center text-base font-bold text-neutral-900 dark:text-white">
          {examTitle}
        </Text>

        {/* Stats row */}
        <View className="mb-6 w-full flex-row justify-around">
          <StatItem label="Đúng" value={`${String(correctCount).padStart(2, '0')}/${totalCount}`} />
          <StatItem label="Thời gian" value={elapsedDisplay} />
          <View className="items-center">
            <Text className="mb-1 text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
              Kết quả
            </Text>
            <View className={`rounded-md px-2 py-0.5 ${isPassed ? 'bg-green-100' : 'bg-red-50'}`}>
              <Text className={`text-xs font-bold ${isPassed ? 'text-green-600' : 'text-red-500'}`}>
                {isPassed ? 'ĐẠT' : 'CHƯA ĐẠT'}
              </Text>
            </View>
          </View>
        </View>

        {/* Date issued */}
        <View className="self-start rounded-xl border border-neutral-200 px-3 py-1.5 dark:border-neutral-600">
          <Text className="text-[9px] font-semibold tracking-widest text-neutral-400 uppercase">
            Ngày cấp
          </Text>
          <Text className="text-xs font-bold text-neutral-700 dark:text-neutral-200">{dateStr}</Text>
        </View>
      </View>
    </View>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View className="items-center">
      <Text className="mb-1 text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
        {label}
      </Text>
      <Text className="text-lg font-bold text-[#e53935]">{value}</Text>
    </View>
  );
}
