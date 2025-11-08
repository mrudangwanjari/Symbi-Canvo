// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api'; // Axios instance to talk to backend

const AuthContext = createContext();

// Custom hook for easy usage
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Runs once when app starts — checks for saved token
  useEffect(() => {
    const token = localStorage.getItem('symbi_token');
    if (token) {
      api
        .get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setUser(res.data.user))
        .catch(() => localStorage.removeItem('symbi_token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Signup
  const signup = async (data) => {
    const res = await api.post('/api/auth/signup', data);
    localStorage.setItem('symbi_token', res.data.token);
    setUser(res.data.user);
  };

  // Login
  const login = async (data) => {
    const res = await api.post('/api/auth/login', data);
    localStorage.setItem('symbi_token', res.data.token);
    setUser(res.data.user);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('symbi_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
