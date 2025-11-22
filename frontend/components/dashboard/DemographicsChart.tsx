import React from 'react';

interface DemographicsChartProps {
    totalParticipants: number;
}

const DemographicsChart: React.FC<DemographicsChartProps> = ({ totalParticipants }) => {
    return (
        <div className="col-span-3 lg:col-span-1 rounded-xl glassmorphic-card p-6 flex flex-col items-center justify-center">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4 w-full">
                Demographics
            </h2>
            <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#1aff8f"
                        strokeWidth="4"
                    ></path>
                    <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                        fill="none"
                        stroke="#ff9062"
                        strokeDasharray="45, 100"
                        strokeWidth="4"
                    ></path>
                    <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
                        fill="none"
                        stroke="#7920df"
                        strokeDasharray="25, 100"
                        strokeWidth="4"
                        transform="rotate(162, 18, 18)"
                    ></path>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-white text-3xl font-bold">{totalParticipants}</span>
                    <span className="text-white/60 text-sm">Participants</span>
                </div>
            </div>
            <div className="flex justify-around w-full mt-4 text-xs">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1aff8f]"></span>
                    <span className="text-white/80">18-25</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9062]"></span>
                    <span className="text-white/80">26-40</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7920df]"></span>
                    <span className="text-white/80">41+</span>
                </div>
            </div>
        </div>
    );
};

export default DemographicsChart;
