import * as React from 'react';

import { Pressable } from '@/components/ui';
import { Bookmark, Menu, Speaker } from '@/components/ui/icons';

/**
 * Nhóm nút thao tác ở giữa thanh điều hướng câu hỏi: danh sách câu, đọc, đánh dấu.
 */
export function ExamCenterActions() {
  return (
    <>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Menu color="#2E3C4B" width={20} height={20} />
      </Pressable>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Speaker />
      </Pressable>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Bookmark />
      </Pressable>
    </>
  );
}
