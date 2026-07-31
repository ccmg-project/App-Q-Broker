/**
 * Format response chuẩn của BE (`ApiResponse.success` + `ResponseInterceptor`
 * bên ccmg-zalominiapp-service). Mọi endpoint đều bọc payload trong `data`.
 */
export type ApiEnvelope<T> = {
  statusCode: number;
  success: boolean;
  data: T;
  meta?: ApiMeta;
  message: string;
  timestamp: string;
  path: string;
};

/** Thông tin phân trang BE gắn kèm ở các endpoint dạng list. */
export type ApiMeta = {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
};
