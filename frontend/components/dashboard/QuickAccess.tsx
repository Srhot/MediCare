import React from 'react';

const QuickAccess: React.FC = () => {
    return (
        <div className="col-span-3 lg:col-span-2 rounded-xl glassmorphic-card p-6">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Quick Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                    className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                    href="#"
                >
                    <span className="material-symbols-outlined text-primary text-2xl">description</span>
                    <span className="text-white font-medium">View All Reports</span>
                </a>
                <a
                    className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                    href="#"
                >
                    <span className="material-symbols-outlined text-primary text-2xl">mail</span>
                    <span className="text-white font-medium">Manage Invitations</span>
                </a>
                <a
                    className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                    href="#"
                >
                    <span className="material-symbols-outlined text-primary text-2xl">database</span>
                    <span className="text-white font-medium">Export Data</span>
                </a>
                <a
                    className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                    href="#"
                >
                    <span className="material-symbols-outlined text-primary text-2xl">help</span>
                    <span className="text-white font-medium">Support Center</span>
                </a>
            </div>
        </div>
    );
};

export default QuickAccess;
