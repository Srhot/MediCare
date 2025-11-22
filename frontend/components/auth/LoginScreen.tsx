'use client';
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

const LoginScreen = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Quick login for testing
    const quickLogin = async (testEmail: string, testPassword: string) => {
        setEmail(testEmail);
        setPassword(testPassword);
        setLoading(true);
        setError('');
        try {
            await login(testEmail, testPassword);
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#130c1a] flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="material-symbols-outlined text-primary text-5xl">local_hospital</span>
                        <h1 className="text-white text-4xl font-bold">MediCare</h1>
                    </div>
                    <p className="text-white/60 text-lg">Hospital Management System</p>
                </div>

                {/* Login Form */}
                <div className="bg-[#211c26] p-8 rounded-2xl border border-white/10">
                    <h2 className="text-white text-2xl font-bold mb-6">Sign In</h2>

                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-white/70 text-sm mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-white/70 text-sm mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    {/* Demo Account Shortcuts */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                        <p className="text-white/50 text-xs text-center mb-3">Quick Login (Test Accounts)</p>
                        <div className="grid grid-cols-3 gap-2">
                            <button
                                onClick={() => quickLogin('doctor@example.com', 'Password123!')}
                                disabled={loading}
                                className="px-3 py-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-xs hover:bg-green-500/20 transition-colors disabled:opacity-50"
                            >
                                Doctor
                            </button>
                            <button
                                onClick={() => quickLogin('patient@example.com', 'Password123!')}
                                disabled={loading}
                                className="px-3 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-xs hover:bg-blue-500/20 transition-colors disabled:opacity-50"
                            >
                                Patient
                            </button>
                            <button
                                onClick={() => quickLogin('admin@example.com', 'Password123!')}
                                disabled={loading}
                                className="px-3 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg text-xs hover:bg-purple-500/20 transition-colors disabled:opacity-50"
                            >
                                Admin
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center text-white/30 text-sm">
                    © 2025 MediCare Hospital. Secure Access Only.
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
