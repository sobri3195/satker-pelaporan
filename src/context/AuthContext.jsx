import { createContext, useContext, useState } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (email, password) => {
    const user = mockUsers.find(
      u => u.email === email && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const loginAsRole = (role) => {
    const user = mockUsers.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Role not found' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = (role) => {
    loginAsRole(role);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, loginAsRole, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};
