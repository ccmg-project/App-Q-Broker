import type { Banner, GetBannersResponse } from './banner-type';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8001/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function getActiveBannersApi(position: string = 'HOME'): Promise<Banner[]> {
  const response = await apiClient.get<GetBannersResponse>(
    `/banners/active?position=${position}`,
  );
  return response.data.data;
}
