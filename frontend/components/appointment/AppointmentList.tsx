'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';

interface Appointment {
    id: number;
    doctor: { name: string; specialization: string };
    patient: { name: string };
    start_time: string;
    end_time: string;
    status: string;
    reason: string;
}

const AppointmentList: React.FC = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const fetchAppointments = async () => {
            setLoading(true);
            try {
                let url = 'http://localhost:3000/api/v1/appointments';
                const params: any = {};

                if (user.role === 'doctor') {
                    params.doctor_id = user.id;
                } else if (user.role === 'patient') {
                    params.patient_id = user.id;
                }
                // Admin sees all (no params)

                const response = await axios.get(url, { params });
                setAppointments(response.data);
            } catch (error) {
                console.error('Error fetching appointments:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, [user]);

    if (!user) return null;
    if (loading) return <div className="text-white/70 animate-pulse">Loading appointments...</div>;

    return (
        <div className="space-y-4">
            <h3 className="text-white text-xl font-bold mb-4">
                {user.role === 'patient' ? 'My Appointments' :
                    user.role === 'doctor' ? 'Upcoming Appointments' : 'All Appointments'}
            </h3>

            {appointments.length === 0 ? (
                <div className="text-white/50 p-6 bg-white/5 rounded-lg border border-white/10 text-center">
                    No appointments found.
                </div>
            ) : (
                <div className="grid gap-4">
                    {appointments.map((apt) => (
                        <div key={apt.id} className="bg-white/5 p-4 rounded-lg border border-white/10 flex justify-between items-center hover:bg-white/10 transition-colors">
                            <div>
                                <div className="text-white font-medium flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-sm">event</span>
                                    {new Date(apt.start_time).toLocaleDateString()}
                                    <span className="text-white/50">|</span>
                                    <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                                    {new Date(apt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                                <div className="text-white/70 text-sm mt-1">
                                    {user.role === 'patient' ? (
                                        <>Doctor: <span className="text-white">{apt.doctor?.name}</span> ({apt.doctor?.specialization})</>
                                    ) : (
                                        <>Patient: <span className="text-white">{apt.patient?.name}</span></>
                                    )}
                                </div>
                                <div className="text-white/50 text-xs mt-2 bg-black/20 p-2 rounded inline-block">
                                    Reason: {apt.reason}
                                </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-medium capitalize border ${apt.status === 'confirmed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                apt.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                    'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                {apt.status}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AppointmentList;
