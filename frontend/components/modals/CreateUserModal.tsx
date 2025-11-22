import React, { useState } from 'react';
import axios from 'axios';

interface CreateUserModalProps {
    onClose: () => void;
}

const CreateUserModal: React.FC<CreateUserModalProps> = ({ onClose }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('patient');
    const [specialization, setSpecialization] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSubmit = async () => {
        setLoading(true);
        setMessage(null);
        try {
            await axios.post('http://localhost:3000/api/v1/users', {
                user: {
                    name,
                    email,
                    role,
                    specialization: role === 'doctor' ? specialization : undefined
                }
            });
            setMessage({ type: 'success', text: 'User created successfully!' });
            setTimeout(onClose, 1500);
        } catch (error: any) {
            console.error('Error creating user:', error);
            const errorMsg = error.response?.data?.errors?.join(', ') || 'Failed to create user.';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
                <h2 className="text-white text-2xl font-bold mb-4">Add New User</h2>

                {message && (
                    <div className={`p-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {message.text}
                    </div>
                )}

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <option value="patient" className="text-black">Patient</option>
                        <option value="doctor" className="text-black">Doctor</option>
                        <option value="admin" className="text-black">Admin</option>
                    </select>

                    {role === 'doctor' && (
                        <input
                            type="text"
                            placeholder="Specialization (e.g. Cardiology)"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    )}
                </div>
                <div className="flex gap-3 mt-6">
                    <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">Cancel</button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !name || !email}
                        className={`flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white transition-opacity ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
                    >
                        {loading ? 'Creating...' : 'Create'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateUserModal;
