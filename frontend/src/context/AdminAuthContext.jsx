import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("threadora-admin-token");

  useEffect(() => {
    const verifyAdmin = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const user =
          response.data?.data?.user ||
          response.data?.data ||
          response.data?.user;

        if (user?.role !== "admin") {
          localStorage.removeItem("threadora-admin-token");
          setAdmin(null);
        } else {
          setAdmin(user);
        }
      } catch (error) {
        localStorage.removeItem("threadora-admin-token");
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, [token]);

  const login = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });

    const data = response.data?.data || response.data;
    const receivedToken = data?.token || data?.accessToken;
    const user = data?.user;

    if (!receivedToken) {
      throw new Error(
        "Login response did not include an authentication token.",
      );
    }

    // Verify the account and role directly with the backend.
    const meResponse = await api.get("/auth/me", {
      headers: { Authorization: `Bearer ${receivedToken}` },
    });

    const verifiedUser =
      meResponse.data?.data?.user ||
      meResponse.data?.data ||
      meResponse.data?.user ||
      user;

    if (verifiedUser?.role !== "admin") {
      throw new Error("Access denied. This account is not an administrator.");
    }

    localStorage.setItem("threadora-admin-token", receivedToken);
    setAdmin(verifiedUser);

    return verifiedUser;
  };

  const logout = () => {
    localStorage.removeItem("threadora-admin-token");
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }

  return context;
}
