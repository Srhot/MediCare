'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getSurveys, Survey } from '@/lib/api';
import StatsCard from '@/components/dashboard/StatsCard';
import OngoingStudiesTable from '@/components/dashboard/OngoingStudiesTable';
import LiveActivityFeed from '@/components/dashboard/LiveActivityFeed';
import DemographicsChart from '@/components/dashboard/DemographicsChart';
import QuickAccess from '@/components/dashboard/QuickAccess';
import CreateScaleModal from '@/components/modals/CreateScaleModal';
import CreateUserModal from '@/components/modals/CreateUserModal';
import CreateSurveyModal from '@/components/modals/CreateSurveyModal';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalAppointments: 127,
        todaysPatients: 34,
        availableDoctors: 8,
        pendingReviews: 15,
    });

    const [studies, setStudies] = useState<Survey[]>([]);
    const [loading, setLoading] = useState(true);
    const [showFABMenu, setShowFABMenu] = useState(false);
    const [showCreateScaleModal, setShowCreateScaleModal] = useState(false);
    const [showCreateUserModal, setShowCreateUserModal] = useState(false);
    const [showCreateSurveyModal, setShowCreateSurveyModal] = useState(false);

    const { user } = useAuth();

    // Simplified - no surveys fetch to avoid errors
    useEffect(() => {
        setLoading(false);
    }, [user]);

    return (
        <>
            <div className="max-w-7xl mx-auto">
                {/* PageHeading */}
                <div className="flex flex-wrap justify-between items-center gap-3 mb-8">
                    <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Hospital Dashboard</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatsCard
                        title="Total Appointments"
                        value={stats.totalAppointments}
                        trend="+12 this week"
                    />
                    <StatsCard
                        title="Today's Patients"
                        value={stats.todaysPatients}
                        trend="+6 since morning"
                    />
                    <StatsCard
                        title="Available Doctors"
                        value={stats.availableDoctors}
                        trend="2 on leave"
                        trendColor="text-[#ff9062]"
                    />
                    <StatsCard
                        title="Pending Reviews"
                        value={stats.pendingReviews}
                        trend="-3 from yesterday"
                    />
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-3 grid-rows-3 gap-6">
                    <OngoingStudiesTable />
                    <LiveActivityFeed />
                    <DemographicsChart totalParticipants={stats.todaysPatients} />
                    <QuickAccess />
                </div>
            </div>

            {/* Floating Action Button with Menu */}
            <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3">
                {showFABMenu && (
                    <>
                        <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                            <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Create New Survey</span>
                            <button
                                onClick={() => {
                                    setShowCreateSurveyModal(true);
                                    setShowFABMenu(false);
                                }}
                                className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg hover:bg-green-500 transition-colors"
                            >
                                <span className="material-symbols-outlined">science</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                            <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Add New User</span>
                            <button
                                onClick={() => {
                                    setShowCreateUserModal(true);
                                    setShowFABMenu(false);
                                }}
                                className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg hover:bg-cyan-500 transition-colors"
                            >
                                <span className="material-symbols-outlined">person_add</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                            <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Create New Scale</span>
                            <button
                                onClick={() => {
                                    setShowCreateScaleModal(true);
                                    setShowFABMenu(false);
                                }}
                                className="w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center shadow-lg hover:bg-orange-500 transition-colors"
                            >
                                <span className="material-symbols-outlined">psychology</span>
                            </button>
                        </div>
                    </>
                )}
                <button
                    onClick={() => setShowFABMenu(!showFABMenu)}
                    className={`w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 hover:bg-purple-600 transition-all duration-200 ${showFABMenu ? 'rotate-45' : ''
                        }`}
                >
                    <span className="material-symbols-outlined text-3xl">add</span>
                </button>
            </div>

            {/* Modals */}
            {showCreateScaleModal && (
                <CreateScaleModal onClose={() => setShowCreateScaleModal(false)} />
            )}

            {showCreateUserModal && (
                <CreateUserModal onClose={() => setShowCreateUserModal(false)} />
            )}

            {showCreateSurveyModal && (
                <CreateSurveyModal onClose={() => setShowCreateSurveyModal(false)} />
            )}
        </>
    );
}
