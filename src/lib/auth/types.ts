// Domain models - những gì UI/state sử dụng.
export type User = {
  id: string;
  email: string;
  name?: string | null;
  phoneNumber?: string | null;
  gender?: string | null;
  bod?: string | null;
  avatar?: string | null;
};

export type TokenPair = {
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn: number;
};

export type Session = TokenPair & {
  user: User | null;
};

// DTO - phản ánh đúng hợp đồng API. Tách bạch để tránh "magic mapping" trong API.
export type LoginDto = { email: string; password: string };
export type RegisterDto = { name: string; email: string; password: string };
export type UpdateProfileDto = Partial<
  Pick<User, 'name' | 'phoneNumber' | 'gender' | 'bod'>
>;
export type LogoutDto = { refreshToken: string };
export type RefreshTokenDto = { refreshToken: string };

// API response shape - server luôn gói payload trong `data`.
export type ApiEnvelope<T> = { data: T };

export type AuthSuccessDto = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
};

export type AuthResponseDto = AuthSuccessDto;
