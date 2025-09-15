import { apiRequest } from "./queryClient";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiRequest("POST", "/api/auth/login", { email, password });
    const data = await response.json();
    localStorage.setItem("token", data.token);
    return data;
  },

  async signup(username: string, email: string, password: string): Promise<AuthResponse> {
    const response = await apiRequest("POST", "/api/auth/signup", { username, email, password });
    const data = await response.json();
    localStorage.setItem("token", data.token);
    return data;
  },

  async getCurrentUser(): Promise<AuthUser> {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No token found");
    
    const response = await fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (!response.ok) {
      localStorage.removeItem("token");
      throw new Error("Invalid token");
    }
    
    return response.json();
  },

  logout() {
    localStorage.removeItem("token");
  },

  getToken(): string | null {
    return localStorage.getItem("token");
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem("token");
  }
};
