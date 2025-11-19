"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { RegisterDto, LoginDto, AuthResponse, User } from "@/types/auth";
import { registerUser, loginUser, logoutUser, getCurrentUser } from "@/lib/api";

export const authKeys = {
  all: ["auth"] as const,
  user: () => [...authKeys.all, "user"] as const,
  currentUser: (token: string) => [...authKeys.user(), token] as const,
};

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterDto) => registerUser(data),
    onSuccess: (data: AuthResponse) => {
      localStorage.setItem("accessToken", data.accessToken);
      queryClient.setQueryData(authKeys.user(), data.user);
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginDto) => loginUser(data),
    onSuccess: (data: AuthResponse) => {
      localStorage.setItem("accessToken", data.accessToken);
      queryClient.setQueryData(authKeys.user(), data.user);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => logoutUser(),
    onSuccess: () => {
      localStorage.removeItem("accessToken");
      queryClient.setQueryData(authKeys.user(), null);
      queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
}

export function useCurrentUser() {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  return useQuery<User | null>({
    queryKey: authKeys.user(),
    queryFn: async () => {
      if (!token) return null;
      try {
        return await getCurrentUser(token);
      } catch {
        localStorage.removeItem("accessToken");
        return null;
      }
    },
    enabled: !!token,
  });
}

export function useIsAuthenticated() {
  const { data: user, isLoading } = useCurrentUser();
  return {
    isAuthenticated: !!user,
    isLoading,
  };
}
