/**
 * Backend bọc mọi response thành công trong cùng một envelope.
 */
export type ApiEnvelope<TData, TMeta = undefined> = {
  statusCode: number;
  success: boolean;
  data: TData | null;
  meta?: TMeta;
  message: string;
  timestamp: string;
  path: string;
};
