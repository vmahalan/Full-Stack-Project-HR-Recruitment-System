import { createContext, useContext, useState } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

const USER_STORAGE_KEY = "recruitment-user";

const loadStoredUser = () => {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser);

  // ✅ session save karne ka main function
  const persistSession = (payload) => {
    const sessionUser = {
      userId: payload.userId,
      name: payload.name,
      email: payload.email,
      role: payload.role
    };

    localStorage.setItem("token", payload.token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  // ✅ LOGIN FIXED
  const login = async (credentials) => {
    try {
      const { data } = await authService.login(credentials);

      console.log("LOGIN RESPONSE:", data);

      // 🔥 main fix
      persistSession(data);

      return data;
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      throw error;
    }
  };

  // ✅ REGISTER (already correct)
  const register = async (values) => {
    const { data } = await authService.register(values);
    persistSession(data);
    return data;
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}