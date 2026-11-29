export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export const API_ENDPOINTS = {
  login: "/auth/login",
  register: "/auth/register",
  products: "/productos",
} as const;
