import { apiPaths, apiRequest, type LoginRequest, type LoginResponse } from '@/shared/api';

export function login(body: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>(apiPaths.auth.login, {
    method: 'POST',
    body,
    cache: 'no-store',
  });
}