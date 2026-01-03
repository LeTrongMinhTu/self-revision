import { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Lấy token từ localStorage nếu reload
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  // wrapper setToken để vừa lưu vào state vừa lưu vào localStorage
  const saveToken = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
  };

  return (
    <AuthContext.Provider value={{ token, setToken: saveToken }}>
      {children}
    </AuthContext.Provider>
  );
}
