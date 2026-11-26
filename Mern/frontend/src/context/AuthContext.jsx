import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sms_token');
    if (!token) return setLoading(false);
    api
      .get('/auth/me')
      .then((r) => setUser(r.data.result))
      .catch(() => localStorage.removeItem('sms_token'))
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (path, body) => {
    const { data } = await api.post(`/auth/${path}`, body);
    const { token, user } = data.result;
    localStorage.setItem('sms_token', token);
    setUser(user);
  };

  const value = {
    user,
    loading,
    login: (body) => authenticate('login', body),
    signup: (body) => authenticate('signup', body),
    logout: () => {
      localStorage.removeItem('sms_token');
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
