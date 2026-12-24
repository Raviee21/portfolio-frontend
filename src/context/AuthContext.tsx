import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AuthContext } from "./auth-context";
import {
  apiClient,
  registerUnauthorizedHandler,
  tokenStorage,
} from "@/lib/apiClient";

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => tokenStorage.get());

  const logout = useCallback(() => {
    tokenStorage.clear();
    setToken(null);
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      logout();
      if (window.location.pathname.startsWith("/admin")) {
        window.location.replace("/");
      }
    });
  }, [logout]);

  const login = useCallback(
    async ({ email, password }: LoginCredentials) => {
      const { data } = await apiClient.post<LoginResponse>("/api/auth/login", {
        email: email.trim(),
        password,
      });
      if (!data?.token) {
        throw new Error("Authentication response did not include a token.");
      }
      tokenStorage.set(data.token);
      setToken(data.token);
    },
    [],
  );

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
