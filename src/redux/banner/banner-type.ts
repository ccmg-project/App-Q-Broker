export type Banner = {
  _id: string;
  title: string;
  description: string;
  linkUrl: string;
  imageUrl: string;
  status: 'active' | 'inactive' | string;
  order: number;
  position: string;
  startDate: string;
  endDate: string;
  autoStartExecutedAt: string | null;
  autoEndExecutedAt: string | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
  id: string;
  effectiveStatus: boolean;
};

export type GetBannersResponse = {
  statusCode: number;
  success: boolean;
  data: Banner[];
  message: string;
  timestamp: string;
  path: string;
};
