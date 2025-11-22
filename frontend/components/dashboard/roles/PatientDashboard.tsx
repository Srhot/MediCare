'use client';
import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import AppointmentList from '@/components/appointment/AppointmentList';

const PatientDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-8 rounded-2xl border border-white/10">
                <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}</h1>
                <p className="text-white/60">Manage your health journey with ease.</p>

                <div className="flex gap-4 mt-6">
                    <Link href="/appointments" className="bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined">add_circle</span>
                        Book New Appointment
                    </Link>
                    <Link href="/surveys" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined">assignment</span>
                        My Forms
                    </Link>
                </div>
            </div>

            {/* Appointments Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-[#211c26] p-6 rounded-xl border border-white/10">
                    <AppointmentList />
                </div>

                {/* Quick Stats / Info */}
                <div className="space-y-6">
                    <div className="bg-[#211c26] p-6 rounded-xl border border-white/10">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-green-400">vital_signs</span>
                            Health Status
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-white/60">Last Check-up</span>
                                <span className="text-white">2 weeks ago</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-white/60">Next Appointment</span>
                                <span className="text-white">Nov 24, 2025</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full mt-2">
                                <div className="bg-green-500 h-2 rounded-full w-[85%]"></div>
                            </div>
                            <p className="text-xs text-white/40 text-center">Profile Completion: 85%</p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 p-6 rounded-xl border border-white/10">
                        <h3 className="text-white font-bold mb-2">Need Help?</h3>
                        <p className="text-white/60 text-sm mb-4">Our support team is available 24/7 for your medical queries.</p>
                        <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white text-sm rounded-lg transition-colors">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
