import React, { createContext, useContext, useState, useEffect } from 'react';

type AgentStatus = 'pending' | 'approved' | 'rejected';

export interface Agent {
    id: string;
    name: string;
    email: string;
    status: AgentStatus;
    phone: string;
    avatar: string;
}

interface AuthContextType {
    agent: Agent | null;
    login: (agent: Agent) => void;
    register: (agent: Agent) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [agent, setAgent] = useState<Agent | null>(() => {
        const stored = localStorage.getItem('estate_agent');
        if (stored) return JSON.parse(stored);
        return null;
    });

    useEffect(() => {
        // Poll for status update from admin (mocking database)
        const checkStatus = () => {
            if (agent && agent.status === 'pending') {
                const agentsList = JSON.parse(localStorage.getItem('estate_all_agents') || '[]');
                const updatedMe = agentsList.find((a: Agent) => a.id === agent.id);
                if (updatedMe && updatedMe.status !== agent.status) {
                    setAgent(updatedMe);
                    localStorage.setItem('estate_agent', JSON.stringify(updatedMe));
                }
            }
        };
        const interval = setInterval(checkStatus, 3000);
        return () => clearInterval(interval);
    }, [agent]);

    const login = (userData: Agent) => {
        setAgent(userData);
        localStorage.setItem('estate_agent', JSON.stringify(userData));
        
        // Treat agents as normal users on the client app too
        localStorage.setItem('client_user', JSON.stringify({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            photoUrl: userData.avatar,
            role: 'agent'
        }));
    };

    const register = (userData: Agent) => {
        setAgent(userData);
        localStorage.setItem('estate_agent', JSON.stringify(userData));
        
        // Save to global agents list so admin can see
        const allAgents = JSON.parse(localStorage.getItem('estate_all_agents') || '[]');
        localStorage.setItem('estate_all_agents', JSON.stringify([...allAgents, userData]));

        // Treat agents as normal users on the client app too
        localStorage.setItem('client_user', JSON.stringify({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            photoUrl: userData.avatar,
            role: 'agent'
        }));
    };

    const logout = () => {
        setAgent(null);
        localStorage.removeItem('estate_agent');
        localStorage.removeItem('client_user');
    };

    return (
        <AuthContext.Provider value={{ agent, login, register, logout, isAuthenticated: !!agent }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
