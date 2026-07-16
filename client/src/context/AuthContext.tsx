import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Activity {
  id: string;
  type: 'inquiry' | 'chat' | 'call' | 'system';
  description: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
  phone?: string;
  address?: string;
  income?: string;
  mortgageAmount?: string;
  employmentStatus?: string;
  loanType?: string;
  activities?: Activity[];
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  logActivity: (type: Activity['type'], description: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load from local storage for persistence across reloads during mock
    const saved = localStorage.getItem('client_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('client_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('client_user');
  };

  const updateUser = (data: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      localStorage.setItem('client_user', JSON.stringify(updated));
      return updated;
    });
  };

  const logActivity = (type: Activity['type'], description: string) => {
    if (user) {
      const newActivity: Activity = {
        id: Date.now().toString(),
        type,
        description,
        date: new Date().toISOString()
      };
      
      const currentActivities = user.activities || [];
      // Keep only last 50 activities to avoid localStorage bloat
      const updatedActivities = [newActivity, ...currentActivities].slice(0, 50);
      
      updateUser({ activities: updatedActivities });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, logActivity }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
