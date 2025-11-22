'use client';

import React, { useState, useEffect } from 'react';
import api, { getDoctorAvailability, DoctorAvailability } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

interface Doctor {
    id: number;
    name: string;
    specialization: string;
}

const AppointmentForm: React.FC = () => {
    const { user } = useAuth();
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [selectedDoctor, setSelectedDoctor] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const [selectedTime, setSelectedTime] = useState<string>('');
    const [reason, setReason] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [availabilities, setAvailabilities] = useState<DoctorAvailability[]>([]);
    const [bookedSlots, setBookedSlots] = useState<string[]>([]);

    // Generate time slots from 09:00 to 17:00 (30 min intervals)
    const timeSlots = Array.from({ length: 17 }, (_, i) => {
        const hour = Math.floor(i / 2) + 9;
        const minute = (i % 2) * 30;
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    });

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await api.get('/doctors/available');
                setDoctors(response.data);
            } catch (error) {
                console.error('Error fetching doctors:', error);
                setMessage({ type: 'error', text: 'Failed to load doctors. Please check API.' });
            }
        };

        fetchDoctors();
    }, []);

    // Fetch availability and booked slots when doctor or date changes
    useEffect(() => {
        if (!selectedDoctor || !date) return;

        const fetchData = async () => {
            try {
                // 1. Fetch explicit availability/unavailability from doctor_availabilities table
                const availResponse = await getDoctorAvailability(parseInt(selectedDoctor), date);
                setAvailabilities(availResponse);

                // 2. Fetch existing appointments to mark as booked
                const apptResponse = await api.get('/appointments', {
                    params: {
                        doctor_id: selectedDoctor,
                        date: date
                    }
                });

                const booked = apptResponse.data.map((apt: any) => {
                    const d = new Date(apt.start_time);
                    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
                });
                setBookedSlots(booked);

            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [selectedDoctor, date]);

    const isSlotAvailable = (time: string) => {
        // Check if booked
        if (bookedSlots.includes(time)) return { available: false, reason: 'Already Booked' };

        // Check doctor availability records
        const slotTime = time + ':00'; // Match HH:MM:SS format if needed, or just compare HH:MM

        // Find any record for this time that says available: false
        const unavailableRecord = availabilities.find(a => {
            // Simple time comparison - assuming backend returns HH:MM:SS
            const recStart = a.start_time.substring(0, 5); // HH:MM
            return recStart === time && !a.available;
        });

        if (unavailableRecord) return { available: false, reason: 'Doctor Unavailable' };

        return { available: true, reason: 'Available' };
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            setMessage({ type: 'error', text: 'You must be logged in to book an appointment.' });
            return;
        }
        if (!selectedTime) {
            setMessage({ type: 'error', text: 'Please select a time slot.' });
            return;
        }
        setLoading(true);
        setMessage(null);

        try {
            // Combine date and time
            const startDateTime = new Date(`${date}T${selectedTime}`);
            const endDateTime = new Date(startDateTime.getTime() + 30 * 60000); // 30 mins duration

            await api.post('/appointments', {
                appointment: {
                    doctor_id: selectedDoctor,
                    patient_id: user.id,
                    start_time: startDateTime.toISOString(),
                    end_time: endDateTime.toISOString(),
                    reason: reason,
                    status: 'confirmed' // Direct confirm for now
                }
            });

            setMessage({ type: 'success', text: 'Appointment booked successfully!' });
            // Reset form
            setSelectedDoctor('');
            setDate('');
            setSelectedTime('');
            setReason('');
            setBookedSlots([]);
            setAvailabilities([]);
            // Trigger refresh
            window.location.reload();
        } catch (error: any) {
            const errorMsg = error.response?.data?.error || 'Failed to book appointment. Please try again.';
            setMessage({ type: 'error', text: errorMsg });
            console.error('Booking error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-white text-2xl font-bold mb-6">Book an Appointment</h2>

            {message && (
                <div className={`p-4 rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Select Doctor</label>
                        <select
                            value={selectedDoctor}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="" className="text-black">Choose a doctor...</option>
                            {doctors.map((doctor) => (
                                <option key={doctor.id} value={doctor.id} className="text-black">
                                    {doctor.name} {doctor.specialization ? `(${doctor.specialization})` : ''}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                {(!selectedDoctor || !date) && (
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">info</span>
                        Please select a doctor and date to view available appointment times.
                    </div>
                )}

                {selectedDoctor && date && (
                    <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">Available Time Slots</label>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                            {timeSlots.map((slot) => {
                                const status = isSlotAvailable(slot);
                                const isSelected = selectedTime === slot;

                                return (
                                    <button
                                        key={slot}
                                        type="button"
                                        disabled={!status.available}
                                        onClick={() => setSelectedTime(slot)}
                                        title={status.reason}
                                        className={`py-2 px-1 rounded text-sm font-medium transition-all relative group ${!status.available
                                                ? 'bg-white/5 text-white/20 cursor-not-allowed decoration-slice line-through'
                                                : isSelected
                                                    ? 'bg-primary text-white ring-2 ring-primary ring-offset-2 ring-offset-[#211c26]'
                                                    : 'bg-white/10 text-white hover:bg-white/20'
                                            }`}
                                    >
                                        {slot}
                                        {!status.available && (
                                            <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                                                {status.reason}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                        <div className="flex gap-4 mt-2 text-xs text-white/50">
                            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-white/10"></div> Available</div>
                            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-primary"></div> Selected</div>
                            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-white/5 opacity-50"></div> Unavailable</div>
                        </div>
                    </div>
                )}

                <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Reason for Visit</label>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        required
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Briefly describe your symptoms..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || !selectedTime}
                    className={`w-full py-3 rounded-lg bg-primary text-white font-bold text-lg transition-all hover:bg-purple-600 ${loading || !selectedTime ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
            </form>
        </div>
    );
};

export default AppointmentForm;
