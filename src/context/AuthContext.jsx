import { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('erp_users');
      return saved ? JSON.parse(saved) : DEMO_USERS;
    } catch {
      return DEMO_USERS;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('erp_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('erp_users', JSON.stringify(users));
  }, [users]);

  const normalizeMobile = (val = '') => val.replace(/[^\d]/g, '').slice(-10);

  const login = (identifier, password) => {
    const clean = identifier.trim().toLowerCase();
    const cleanPhone = normalizeMobile(identifier);
    const found = users.find(u => {
      const emailMatch = u.email?.toLowerCase() === clean;
      const mobileMatch = cleanPhone.length >= 10 && normalizeMobile(u.mobile || '') === cleanPhone;
      return (emailMatch || mobileMatch) && u.password === password;
    });

    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      localStorage.setItem('erp_user', JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false, error: 'Invalid email/mobile or password' };
  };

  const register = (userData) => {
    const emailLower = userData.email.trim().toLowerCase();
    const phoneDigits = normalizeMobile(userData.mobile || '');

    const exists = users.find(
      u => u.email.toLowerCase() === emailLower || (phoneDigits && normalizeMobile(u.mobile || '') === phoneDigits)
    );
    if (exists) {
      return { success: false, error: 'An account with this email or mobile number already exists.' };
    }

    const initials = (userData.name || 'U')
      .trim()
      .split(/\s+/)
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newUser = {
      id: Date.now(),
      ...userData,
      email: emailLower,
      avatar: initials || 'U',
      joined: new Date().toISOString().split('T')[0],
    };

    setUsers(prev => [...prev, newUser]);
    const { password: _, ...safeUser } = newUser;
    return { success: true, user: safeUser };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('erp_user', JSON.stringify(updatedUser));
    setUsers(prev => prev.map(u => (u.id === user.id ? { ...u, ...updates } : u)));
  };

  const resetPassword = (identifier) => {
    const clean = identifier.trim().toLowerCase();
    const cleanPhone = normalizeMobile(identifier);
    const found = users.find(
      u => u.email?.toLowerCase() === clean || (cleanPhone.length >= 10 && normalizeMobile(u.mobile || '') === cleanPhone)
    );
    if (!found) {
      return { success: false, error: 'No account found matching that email or mobile number.' };
    }
    return {
      success: true,
      message: `Password reset instructions sent for ${found.email}. (Demo password remains: ${found.password})`,
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('erp_user');
  };

  return (
    <AuthContext.Provider value={{ user, users, login, register, updateProfile, resetPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
