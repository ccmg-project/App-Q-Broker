export type TokenPair = {
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn: number;
};

export type User = {
  id: string;
  email: string;
  name?: string | null;
  phoneNumber?: string | null;
  gender?: string | null;
  bod?: string | null;
  avatar?: string | null;
};

export type Session = TokenPair & {
  user: User | null;
};

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
};
