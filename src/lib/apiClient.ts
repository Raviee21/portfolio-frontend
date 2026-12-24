import axios, { AxiosError } from "axios";

const TOKEN_KEY = "portfolio_admin_jwt";
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8081"
).replace(/\/$/, "");

export function resolveAssetUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  if (value.startsWith("/uploads/")) {
    return import.meta.env.VITE_STATIC_MODE === "true" ? value : `${API_BASE_URL}${value}`;
  }
  return value;
}

export const tokenStorage = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token: string) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

let onUnauthorized: (() => void) | null = null;

export function registerUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  // Leave Content-Type unset so the browser/Axios adds the multipart boundary.
  const { data } = await apiClient.post<{ url: string }>(
    "/api/admin/files",
    formData,
    { headers: { "Content-Type": undefined } },
  );
  if (!data.url) {
    throw new Error("Upload response did not include a file URL");
  }
  return data.url;
}

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401 && onUnauthorized) {
      onUnauthorized();
    }
    return Promise.reject(error);
  },
);
