import { useContext } from 'react';
import { AuthContext } from './AuthContext';

export default function RequireAuth({ children }) {
  const { token } = useContext(AuthContext);

  if (!token) {
    return <div style={{ padding: 20, color: 'red' }}>Please log in first!</div>;
  }

  return children;
}
