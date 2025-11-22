'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import AppointmentList from '@/components/appointment/AppointmentList';
import { useAuth } from '@/context/AuthContext';

export default function AppointmentsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
    }, [user, loading, router]);

    if (loading) return <div className="p-8 text-white">Loading...</div>;
    if (!user) return null;

    return (
        <div className="relative flex min-h-screen w-full">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                        <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Appointments</p>
                    </div>

                    {(user.role === 'patient' || user.role === 'admin') && (
                        <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                            <AppointmentForm />
                        </div>
                    )}

                    <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                        <AppointmentList />
                    </div>
                </div>
            </main>
        </div>
    );
}
