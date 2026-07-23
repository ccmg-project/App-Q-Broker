import { AuthGuard } from '@/components/guards/auth-guard';

export default function AuthLayout() {
  return <AuthGuard protectedRoute={false} />;
}
