import * as React from 'react';

import { Pressable } from '@/components/ui';
import { Speaker } from '@/components/ui/icons';

type SpeakerButtonProps = {
  onPress?: () => void;
  /** Kích thước nút (mặc định 40 ~ size-10) */
  size?: 'sm' | 'md';
};

/**
 * Nút loa bo tròn nền xanh nhạt + icon loa outline xanh.
 * Dùng chung cho câu hỏi và các đáp án ở màn xem lại trắc nghiệm.
 */
export function SpeakerButton({ onPress, size = 'md' }: SpeakerButtonProps) {
  const isSm = size === 'sm';
  return (
    <Pressable
      onPress={onPress}
      className={`${isSm ? 'size-8' : 'size-10'} items-center justify-center rounded-full bg-[#e8f4fd] dark:bg-[#1f2d3d]`}
      hitSlop={8}
    >
      <Speaker color="#3b82f6" width={isSm ? 16 : 20} height={isSm ? 16 : 20} />
    </Pressable>
  );
}
