/**
 * Đối tượng áp dụng bộ quy tắc đạo đức.
 * - `foreword`: Thư ngỏ Lời nói đầu (không có Chương/Điều cấm, chỉ văn bản + hình ảnh).
 * - `broker`: Bộ quy tắc dành cho Nhà môi giới BĐS cá nhân.
 * - `agency`: Bộ quy tắc dành cho Sàn giao dịch BĐS.
 */
export type EthicsTargetGroup = 'foreword' | 'broker' | 'agency';

export type EthicsRule = {
  id: string;
  code: string;
  title: string;
  content: string;
  chapterId: string;
};

export type EthicsChapter = {
  id: string;
  chapterNumber: number;
  title: string;
  rules: EthicsRule[];
};

export type ProhibitedAction = {
  id: string;
  order: number;
  title: string;
  description?: string;
};

export type EthicsDataset = {
  targetGroup: EthicsTargetGroup;
  title: string;
  subtitle: string;
  chaptersCount: number;
  rulesCount: number;
  prohibitedCount: number;
  chapters: EthicsChapter[];
  prohibitedActions: ProhibitedAction[];
};

/**
 * Một "trang ảo" - đơn vị hiển thị trong PagerView.
 * type quyết định slide component nào sẽ render.
 */
export type VirtualPageType = 'cover' | 'foreword' | 'chapter' | 'prohibited';

export type VirtualPageRule = {
  id: string;
  code: string;
  title: string;
  content: string;
  isContinued?: boolean;
};

export type VirtualPageProhibitedAction = {
  id: string;
  order: number;
  title: string;
  description?: string;
};

export type VirtualPage = {
  id: string;
  type: VirtualPageType;
  targetGroup: EthicsTargetGroup;
  chapterTitle?: string;
  chapterNumber?: number;
  partNumber?: number;

  /** Chỉ dùng cho type='chapter'. */
  rules?: VirtualPageRule[];

  /** Chỉ dùng cho type='foreword'. */
  forewordParagraphs?: string[];
  showForewordImage?: boolean;
  forewordImageMode?: 'both' | 'img1' | 'img2';

  /** Chỉ dùng cho type='prohibited'. */
  prohibitedActions?: VirtualPageProhibitedAction[];
};
