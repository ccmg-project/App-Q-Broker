// Public API của feature banner. UI chỉ import từ đây để tránh phụ thuộc
// vào cấu trúc nội bộ.

export { bannerApi, type BannerApi, type BannerImageFile } from './api';

export {
  BannerError,
  BannerErrorCode,
  type BannerErrorCodeValue,
  toBannerError,
} from './errors';

export { bannerLog } from './logger';

export {
  bannerQueryKeys,
  type CreateBannerInput,
  type UpdateBannerInput,
  useActiveBanners,
  useAdminBanners,
  useBannerDetail,
  useCheckDuplicateBanner,
  type UseCheckDuplicateBannerOptions,
  useCreateBanner,
  useDeleteBanner,
  useUpdateBanner,
} from './queries';

export {
  type ApiEnvelope,
  type Banner,
  BANNER_POSITIONS,
  BANNER_STATUSES,
  BannerPosition,
  type BannerPositionValue,
  BannerStatus,
  type BannerStatusValue,
  type CheckDuplicateBannerDto,
  type CheckDuplicateBannerResult,
  type CreateBannerDto,
  type QueryActiveBannerDto,
  type QueryBannerDto,
  type UpdateBannerDto,
} from './types';
