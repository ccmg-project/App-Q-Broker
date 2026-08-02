// Domain models - những gì UI/state sử dụng trong feature banner.
// Phản ánh đúng hợp đồng API của BannerController (xem service/src/modules/banners).

/**
 * Vị trí hiển thị banner - khớp với enum BannerPosition ở backend.
 * Giữ nguyên chữ hoa vì server đang dùng `String` enum với values viết hoa.
 */
export const BannerPosition = {
  HOME: 'HOME',
  COURSE_HUB: 'COURSE_HUB',
  EXAM_HUB: 'EXAM_HUB',
  POPUP: 'POPUP',
} as const;

export type BannerPositionValue = (typeof BannerPosition)[keyof typeof BannerPosition];

export const BANNER_POSITIONS = Object.values(BannerPosition);

/**
 * Trạng thái banner - khớp với enum BannerStatus ở backend.
 * Server normalize về lowercase qua Transform decorator, FE cũng lowercase để so sánh.
 */
export const BannerStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const;

export type BannerStatusValue = (typeof BannerStatus)[keyof typeof BannerStatus];

export const BANNER_STATUSES = Object.values(BannerStatus);

/**
 * Domain model dùng trong UI sau khi đã unwrap ApiEnvelope.
 * id chuẩn hoá từ virtual `id` của Mongoose (BE đã setup trong banner.schema.ts).
 */
export type Banner = {
  id: string;
  title: string;
  description: string;
  linkUrl: string;
  imageUrl: string;
  status: BannerStatusValue;
  order: number;
  position: BannerPositionValue;
  startDate: string | null;
  endDate: string | null;
  /** Trạng thái hiển thị thực tế = status active + nằm trong khoảng startDate/endDate. */
  effectiveStatus?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

// DTO - phản ánh đúng hợp đồng API.
export type CreateBannerDto = {
  title: string;
  description: string;
  linkUrl: string;
  status?: BannerStatusValue;
  order?: number;
  position?: BannerPositionValue;
  startDate?: string | null;
  endDate?: string | null;
};

export type UpdateBannerDto = Partial<
  Pick<
    CreateBannerDto,
    'title' | 'description' | 'linkUrl' | 'status' | 'order' | 'position' | 'startDate' | 'endDate'
  >
> & {
  /** URL ảnh mới khi admin không upload file mới. */
  imageUrl?: string;
};

export type QueryActiveBannerDto = {
  position?: BannerPositionValue;
};

export type QueryBannerDto = QueryActiveBannerDto & {
  status?: BannerStatusValue;
};

export type CheckDuplicateBannerDto = {
  title: string;
  excludeId?: string;
};

export type CheckDuplicateBannerResult = {
  exists: boolean;
};

// API response shape - server luôn gói payload trong `data` (xem ApiResponse service).
export type ApiEnvelope<T> = { data: T };
