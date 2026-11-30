import { apiClient } from './apiClient.ts';
import { AUTH_REGISTER_URL, AUTH_LOGIN_URL } from '../constants.ts';
import type { RegisterBody, LoginBody, AuthUser } from '../types/auth.ts';
import type { Profile } from '../types/profile.ts';
import type { ApiResponse } from '../types/api.ts';

export function registerUser(body: RegisterBody) {
  return apiClient<ApiResponse<Profile>>(AUTH_REGISTER_URL, {
    body,
    authHeaders: false,
  });
}

export function loginUser(body: LoginBody) {
  return apiClient<ApiResponse<AuthUser>>(AUTH_LOGIN_URL, {
    body,
    authHeaders: false,
  });
}
