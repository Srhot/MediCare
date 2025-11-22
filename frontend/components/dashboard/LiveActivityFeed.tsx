import React from 'react';

const LiveActivityFeed: React.FC = () => {
    return (
        <div className="col-span-3 lg:col-span-1 row-span-2 rounded-xl glassmorphic-card p-6 flex flex-col">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">
                Live Activity
            </h2>
            <div className="flex-1 space-y-4 overflow-y-auto">
                <div className="flex gap-4 items-start pulse-animation">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-primary">person_add</span>
                    </div>
                    <div>
                        <p className="text-white text-sm font-medium">
                            New participant <span className="text-primary">#1487</span> joined.
                        </p>
                        <p className="text-white/50 text-xs">1 min ago</p>
                    </div>
                </div>
                <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-primary">task_alt</span>
                    </div>
                    <div>
                        <p className="text-white text-sm font-medium">
                            Participant <span className="text-primary">#1302</span> completed Sleep Study.
                        </p>
                        <p className="text-white/50 text-xs">5 mins ago</p>
                    </div>
                </div>
                <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-primary">article</span>
                    </div>
                    <div>
                        <p className="text-white text-sm font-medium">New submission for Cognitive Bias study.</p>
                        <p className="text-white/50 text-xs">12 mins ago</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveActivityFeed;
