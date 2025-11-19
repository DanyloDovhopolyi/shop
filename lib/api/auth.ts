/**
 * Authentication API service
 */

import type { RegisterDto, LoginDto, AuthResponse, User } from "@/types/auth";
import { API_ENDPOINTS, apiFetch } from "./config";

/**
 * Register a new user
 */
export async function registerUser(data: RegisterDto): Promise<AuthResponse> {
  return apiFetch<AuthResponse>(API_ENDPOINTS.auth.register, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Login user
 */
export async function loginUser(data: LoginDto): Promise<AuthResponse> {
  return apiFetch<AuthResponse>(API_ENDPOINTS.auth.login, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Logout user
 */
export async function logoutUser(): Promise<void> {
  return apiFetch<void>(API_ENDPOINTS.auth.logout, {
    method: "POST",
  });
}

/**
 * Get current user
 */
export async function getCurrentUser(token: string): Promise<User> {
  return apiFetch<User>(API_ENDPOINTS.auth.me, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
