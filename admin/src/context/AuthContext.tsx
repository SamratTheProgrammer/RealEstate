import React, { createContext, useContext, useState, useEffect } from 'react';

interface UserInfo {
    name: string;
    email: string;
}

interface AuthContextType {
    isAuthenticated: boolean;
    user: UserInfo | null;
    login: (name: string, email: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        return localStorage.getItem('admin_auth') === 'true';
    });
    const [user, setUser] = useState<UserInfo | null>(() => {
        const storedUser = localStorage.getItem('admin_user');
        if (storedUser) {
            try { return JSON.parse(storedUser); } catch (e) { return null; }
        }
        return null;
    });

    // Simple mock auth persistence
    useEffect(() => {
        const stored = localStorage.getItem('admin_auth');
        const storedUser = localStorage.getItem('admin_user');
        
        if (stored === 'true') {
            setIsAuthenticated(true);
            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch (e) {
                    // Ignore parse errors
                }
            }
        }
    }, []);

    const login = (name: string, email: string) => {
        setIsAuthenticated(true);
        setUser({ name, email });
        localStorage.setItem('admin_auth', 'true');
        localStorage.setItem('admin_user', JSON.stringify({ name, email }));
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('admin_auth');
        localStorage.removeItem('admin_user');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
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
