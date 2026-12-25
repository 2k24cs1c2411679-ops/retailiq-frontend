import { useState } from "react";
import AuthContext from "./AuthContextValue";

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("retailiq_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("retailiq_user");
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("retailiq_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("retailiq_user");
  };

  const value = {
    user,
    role: user?.role || null,
    storeId: user?.storeId || null,
    isAuthenticated: Boolean(user),
    loading: false,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
