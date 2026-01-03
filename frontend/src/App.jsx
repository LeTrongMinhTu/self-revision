import { AuthProvider, RequireAuth } from './login';
import { useContext } from 'react';
import { AuthContext } from './login/AuthContext';

import Header from './Pages/Header/Header';
import Introduce from './Pages/Main/Section1/Sec1';
import Gallery from './Pages/Main/Section2/Sec2';
import Login from './login/Login';

function AppContent() {
  const { token } = useContext(AuthContext);

  return token ? (
    <RequireAuth>
      <Header />
      <Introduce />
      <Gallery />
    </RequireAuth>
  ) : (
    <Login />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
