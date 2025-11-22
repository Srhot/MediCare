'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getUsers, User } from '@/lib/api';
import axios from 'axios';

export default function UserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                // In a real app, we'd have a specific endpoint for a single user
                // For now, we'll fetch all and find the one we need, or use the ID if the API supports it
                // Assuming GET /api/v1/users/:id works based on the controller code I saw earlier
                const response = await axios.get(`http://localhost:3000/api/v1/users/${params.id}`);
                setUser(response.data);
            } catch (error) {
                console.error('Error fetching user:', error);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchUser();
        }
    }, [params.id]);

    if (loading) {
        return (
            <div className="flex min-h-screen w-full bg-[#130c1a] items-center justify-center">
                <div className="text-white text-xl">Loading patient details...</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-screen w-full bg-[#130c1a] items-center justify-center">
                <div className="text-white text-xl">User not found</div>
            </div>
        );
    }

    return (
        <div className="relative flex min-h-screen w-full">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto">
                {/* Header / Breadcrumb */}
                <div className="mb-8">
                    <button
                        onClick={() => router.back()}
                        className="text-white/50 hover:text-white flex items-center gap-2 mb-4 transition-colors"
                    >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        Back to List
                    </button>

                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold text-white mb-2">{user.name}</h1>
                                <div className="flex items-center gap-3 text-white/60">
                                    <span className="flex items-center gap-1 text-sm">
                                        <span className="material-symbols-outlined text-sm">mail</span>
                                        {user.email}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-white/30"></span>
                                    <span className="flex items-center gap-1 text-sm uppercase tracking-wider">
                                        {user.role}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => alert('Edit Profile functionality to be implemented')}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined">edit</span>
                                Edit Profile
                            </button>
                            <button
                                onClick={() => router.push('/appointments')}
                                className="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined">add_circle</span>
                                New Appointment
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-8 border-b border-white/10 mb-8">
                    {['overview', 'medical_history', 'appointments', 'lab_results'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-sm font-medium capitalize transition-colors relative ${activeTab === tab ? 'text-white' : 'text-white/50 hover:text-white/80'
                                }`}
                        >
                            {tab.replace('_', ' ')}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Info Column */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Vitals Card (Mock Data) */}
                        <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-red-400">favorite</span>
                                Latest Vitals
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-white/5 p-4 rounded-lg">
                                    <p className="text-white/50 text-xs mb-1">Heart Rate</p>
                                    <p className="text-white text-xl font-bold">72 <span className="text-sm font-normal text-white/50">bpm</span></p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-lg">
                                    <p className="text-white/50 text-xs mb-1">Blood Pressure</p>
                                    <p className="text-white text-xl font-bold">120/80</p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-lg">
                                    <p className="text-white/50 text-xs mb-1">Temperature</p>
                                    <p className="text-white text-xl font-bold">36.6 <span className="text-sm font-normal text-white/50">°C</span></p>
                                </div>
                                <div className="bg-white/5 p-4 rounded-lg">
                                    <p className="text-white/50 text-xs mb-1">Weight</p>
                                    <p className="text-white text-xl font-bold">75 <span className="text-sm font-normal text-white/50">kg</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Clinical Notes */}
                        <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-white font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-yellow-400">description</span>
                                    Clinical Notes
                                </h3>
                                <button className="text-primary text-sm hover:underline">+ Add Note</button>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-white font-medium">General Checkup</span>
                                        <span className="text-white/40 text-xs">Nov 20, 2025</span>
                                    </div>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        Patient reports feeling well. No complaints of pain or discomfort. Blood pressure is within normal range. Advised to continue regular exercise.
                                    </p>
                                    <div className="mt-3 flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-xs text-green-400 font-bold">D</div>
                                        <span className="text-white/40 text-xs">Dr. Michael Chen</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                            <h3 className="text-white font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-2">
                                <button className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm flex items-center gap-3 transition-colors text-left">
                                    <span className="material-symbols-outlined text-white/50">prescriptions</span>
                                    Prescribe Medication
                                </button>
                                <button className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm flex items-center gap-3 transition-colors text-left">
                                    <span className="material-symbols-outlined text-white/50">science</span>
                                    Order Lab Tests
                                </button>
                                <button className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm flex items-center gap-3 transition-colors text-left">
                                    <span className="material-symbols-outlined text-white/50">history</span>
                                    View Full History
                                </button>
                            </div>
                        </div>

                        {/* Upcoming Appointments */}
                        <div className="bg-[#211c26] rounded-xl p-6 border border-white/10">
                            <h3 className="text-white font-bold mb-4">Upcoming</h3>
                            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="material-symbols-outlined text-primary">calendar_month</span>
                                    <span className="text-white font-medium text-sm">Nov 24, 2025</span>
                                </div>
                                <p className="text-white/70 text-xs pl-9">Follow-up Consultation</p>
                                <p className="text-white/50 text-xs pl-9 mt-1">10:30 AM - 11:00 AM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
