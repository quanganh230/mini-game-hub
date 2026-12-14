
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

// Tạo AuthContext
const AuthContext = createContext(null);

// AuthProvider quản lý trạng thái đăng nhập toàn ứng dụng
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Kiểm tra token khi ứng dụng khởi động
  useEffect(() => {
    const token = localStorage.getItem("mgh_token");

    if (!token) {
      setLoading(false);
      return;
    }

    api.get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
      })
      .catch(() => {
        localStorage.removeItem("mgh_token");
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Hàm đăng nhập và đăng ký
  const authenticate = async (endpoint, payload) => {
    const { data } = await api.post(
      `/auth/${endpoint}`,
      payload
    );

    localStorage.setItem("mgh_token", data.token);
    setUser(data.user);

    return data.user;
  };

  // Đăng xuất
  const logout = () => {
    localStorage.removeItem("mgh_token");
    setUser(null);
  };

  // Cập nhật thông tin người dùng
  const refreshUser = async () => {
    const { data } = await api.get("/auth/me");

    setUser(data.user);

    return data.user;
  };

  // Cung cấp dữ liệu xác thực cho toàn ứng dụng
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,

        login: (payload) =>
          authenticate("login", payload),

        register: (payload) =>
          authenticate("register", payload),

        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook sử dụng AuthContext
export const useAuth = () => {
  return useContext(AuthContext);
};
