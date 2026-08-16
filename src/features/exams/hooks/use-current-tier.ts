import { useMyRankingProfile } from '@/lib/ranking';

/**
 * Hook tiện ích: lấy thông tin cấp bậc hiện tại của user
 * để truyền vào ShareCard. Trả về `null` nếu chưa load xong hoặc lỗi.
 */
export function useCurrentTier(): string | null {
  const { data } = useMyRankingProfile();
  return data?.tier?.name ?? null;
}
