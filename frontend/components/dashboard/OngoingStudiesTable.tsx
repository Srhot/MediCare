import React from 'react';

const OngoingStudiesTable: React.FC = () => {
    return (
        <div className="col-span-3 lg:col-span-2 row-span-2 rounded-xl glassmorphic-card p-6 flex flex-col">
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">
                Ongoing Studies
            </h2>
            <div className="flex-1 overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="px-4 py-3 text-left text-white/70 text-sm font-medium leading-normal">
                                Study Name
                            </th>
                            <th className="px-4 py-3 text-left text-white/70 text-sm font-medium leading-normal">Status</th>
                            <th className="px-4 py-3 text-left text-white/70 text-sm font-medium leading-normal">
                                Progress
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-b-white/10">
                            <td className="h-[72px] px-4 py-2 text-white text-sm font-normal leading-normal">
                                Cognitive Bias in Decision Making
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <span className="inline-flex items-center justify-center rounded-full h-7 px-3 bg-primary/20 text-primary text-xs font-medium">
                                    Active
                                </span>
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <div className="flex items-center gap-3">
                                    <div className="w-24 overflow-hidden rounded-full bg-primary/20">
                                        <div className="h-2 rounded-full bg-primary" style={{ width: '85%' }}></div>
                                    </div>
                                    <p className="text-white text-sm font-medium leading-normal">85%</p>
                                </div>
                            </td>
                        </tr>
                        <tr className="border-b border-b-white/10">
                            <td className="h-[72px] px-4 py-2 text-white text-sm font-normal leading-normal">
                                The Effects of Sleep Deprivation
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <span className="inline-flex items-center justify-center rounded-full h-7 px-3 bg-primary/20 text-primary text-xs font-medium">
                                    Active
                                </span>
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <div className="flex items-center gap-3">
                                    <div className="w-24 overflow-hidden rounded-full bg-primary/20">
                                        <div className="h-2 rounded-full bg-primary" style={{ width: '68%' }}></div>
                                    </div>
                                    <p className="text-white text-sm font-medium leading-normal">68%</p>
                                </div>
                            </td>
                        </tr>
                        <tr className="">
                            <td className="h-[72px] px-4 py-2 text-white text-sm font-normal leading-normal">
                                Social Media Impact Study
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <span className="inline-flex items-center justify-center rounded-full h-7 px-3 bg-yellow-500/20 text-yellow-400 text-xs font-medium">
                                    Recruiting
                                </span>
                            </td>
                            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                <div className="flex items-center gap-3">
                                    <div className="w-24 overflow-hidden rounded-full bg-primary/20">
                                        <div className="h-2 rounded-full bg-primary" style={{ width: '28%' }}></div>
                                    </div>
                                    <p className="text-white text-sm font-medium leading-normal">28%</p>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OngoingStudiesTable;
