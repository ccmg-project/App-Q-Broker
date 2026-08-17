import type { EthicsDataset, VirtualPage } from './types';
import { useMemo } from 'react';

/**
 * Hook phân trang động cho bộ quy tắc đạo đức.
 *
 * Khác biệt so với bản gốc (Zalo Mini App):
 * - Bản gốc dùng DOM ẩn (`document.createElement`) để đo chiều cao từng trang rồi pack.
 * - React Native không có DOM nên ta không thể đo trước chiều cao.
 *
 * Cách tiếp cận ở đây:
 * - Mỗi `VirtualPage` ứng với 1 slide ngang trong PagerView.
 * - Bên trong slide dùng `ScrollView` dọc để cuộn nội dung.
 * - Phân trang đơn vị:
 *   + 1 page = 1 chương (chapter) - gộp toàn bộ rules của chương đó trong 1 scroll dọc.
 *   + 1 page = 1 phần foreword (chia paragraph theo cụm 2-3 đoạn để cân đối).
 *   + 1 page = phần prohibited - gộp actions vào 1 scroll dọc.
 *
 * Đơn giản, dễ dự đoán, không cần đo runtime.
 */
export function calculateDynamicPagination(
  dataset: EthicsDataset,
): VirtualPage[] {
  const pages: VirtualPage[] = [];

  if (dataset.targetGroup === 'foreword') {
    return buildForewordPages(dataset);
  }

  // 1. Trang bìa
  pages.push({
    id: `${dataset.targetGroup}-cover`,
    type: 'cover',
    targetGroup: dataset.targetGroup,
    chapterTitle: dataset.title,
  });

  // 2. Mỗi chương = 1 page (scroll dọc trong slide)
  dataset.chapters.forEach((chapter) => {
    pages.push({
      id: `${chapter.id}-full`,
      type: 'chapter',
      targetGroup: dataset.targetGroup,
      chapterTitle: chapter.title,
      chapterNumber: chapter.chapterNumber,
      partNumber: 1,
      rules: chapter.rules.map(r => ({
        id: r.id,
        code: r.code,
        title: r.title,
        content: r.content,
        isContinued: false,
      })),
    });
  });

  // 3. Phụ lục điều cấm
  if (dataset.prohibitedActions.length > 0) {
    pages.push({
      id: `${dataset.targetGroup}-prohibited-full`,
      type: 'prohibited',
      targetGroup: dataset.targetGroup,
      partNumber: 1,
      prohibitedActions: dataset.prohibitedActions,
    });
  }

  return pages;
}

/**
 * Chia các paragraph của Lời nói đầu thành từng page.
 * Cụm 2-3 đoạn / page, page cuối có thêm hình ảnh.
 */
function buildForewordPages(dataset: EthicsDataset): VirtualPage[] {
  const paragraphs = dataset.chapters[0]?.rules.map(r => r.content) ?? [];

  if (paragraphs.length === 0) {
    // Nếu không có paragraph trong chapters, dùng placeholder
    return [
      {
        id: 'foreword-empty',
        type: 'foreword',
        targetGroup: 'foreword',
        partNumber: 1,
        forewordParagraphs: [],
        showForewordImage: false,
      },
    ];
  }

  const pages: VirtualPage[] = [];
  const chunkSize = 2;
  for (let i = 0; i < paragraphs.length; i += chunkSize) {
    const chunk = paragraphs.slice(i, i + chunkSize);
    pages.push({
      id: `foreword-page-${pages.length + 1}`,
      type: 'foreword',
      targetGroup: 'foreword',
      partNumber: pages.length + 1,
      forewordParagraphs: chunk,
      showForewordImage: false,
      forewordImageMode: 'both',
    });
  }

  // Trang cuối: chỉ chứa hình ảnh (gallery)
  pages.push({
    id: `foreword-gallery`,
    type: 'foreword',
    targetGroup: 'foreword',
    partNumber: pages.length + 1,
    forewordParagraphs: [],
    showForewordImage: true,
    forewordImageMode: 'both',
  });

  return pages;
}

export function useDynamicPagination(
  dataset: EthicsDataset,
): VirtualPage[] {
  return useMemo(() => calculateDynamicPagination(dataset), [dataset]);
}
