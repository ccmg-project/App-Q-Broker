import type { AuthResponse, Session, User } from './types';
import { client } from '@/lib/api/client';

type ApiEnvelope<T> = { data: T };
type Credentials = { email: string; password: string };
type RegisterInput = Credentials & { username: string };

export type UpdateProfileInput = Partial<
  Pick<User, 'name' | 'phoneNumber' | 'gender' | 'bod'>
>;

function toSession(response: ApiEnvelope<{ user: User; tokens: AuthResponse }>): Session {
  return { ...response.data.tokens, user: response.data.user };
}

export async function login(input: Credentials): Promise<Session> {
  const { data } = await client.post<ApiEnvelope<{ user: User; tokens: AuthResponse }>>('/v1/auth/login', input);
  return toSession(data);
}

export async function register(input: RegisterInput): Promise<Session> {
  const { username, ...credentials } = input;
  const { data } = await client.post<ApiEnvelope<{ user: User; tokens: AuthResponse }>>('/v1/auth/register', { ...credentials, name: username });
  return toSession(data);
}

export async function logout(refreshToken: string): Promise<void> {
  await client.post('/v1/auth/logout', { refreshToken });
}

export async function me(): Promise<User> {
  const { data } = await client.get<ApiEnvelope<User>>('/v1/auth/me');
  return data.data;
}

export async function updateProfile(input: UpdateProfileInput): Promise<User> {
  const { data } = await client.patch<ApiEnvelope<User>>('/v1/users/me', input);
  return data.data;
}
