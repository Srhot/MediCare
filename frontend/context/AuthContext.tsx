'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/api';

export type Role = 'admin' | 'doctor' | 'patient';

export interface User {
    id: number;
    name: string;
    role: Role;
    specialization?: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: async () => { },
    logout: () => { },
    isAuthenticated: false,
    loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // Auto-login from token on page load
    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            // Verify token and get user data
            api.getCurrentUser()
                .then((userData) => {
                    setUser(userData as User);
                })
                .catch((error) => {
                    console.error('Token validation failed:', error);
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('hospital_user');
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const response = await api.login(email, password);
            const { token, user: userData } = response;

            // Store token
            localStorage.setItem('auth_token', token);
            localStorage.setItem('hospital_user', JSON.stringify(userData));

            setUser(userData as User);
            router.push('/');
        } catch (error: any) {
            console.error('Login failed:', error);
            throw new Error(error.response?.data?.error || 'Invalid email or password');
        }
    };

    const logout = async () => {
        try {
            await api.logout();
        } catch (error) {
            console.error('Logout API call failed:', error);
        } finally {
            setUser(null);
            localStorage.removeItem('auth_token');
            localStorage.removeItem('hospital_user');
            router.push('/');
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
