import { useContext, createContext, useState, useEffect } from "react";
import api from "../api/axios.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");

    if (!savedToken) {
      setLoading(false);
      return;
    }

    api
      .get("/profile")
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        setError("your session expire please login again");
      })
      .finally(() => setLoading(false));
  }, []);

  const register = async (Credential) => {
    setError(null);
    try {
      const { data } = await api.post("/api/user/register", Credential);
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.userResponse);
    } catch (error) {
      setError(error.response?.data?.message || "Registered failed");
      throw error;
    }
  };

  const login = async (Credential) => {
    setError(null);
    try {
      const { data } = await api.post("/api/user/login", Credential);
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.userResponse);
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
      throw error;
    }
  };

  const logout = async () => {
    setError(null);
    try {
      await api.post("/api/user/logout");
    } catch (error) {}
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        isLoggedIn: !!user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
