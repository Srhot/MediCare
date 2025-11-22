import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendColor?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, trend, trendColor = 'text-[#1aff8f]' }) => {
  return (
    <div className="flex flex-col gap-2 rounded-xl p-6 glassmorphic-card">
      <p className="text-white/80 text-base font-medium leading-normal">{title}</p>
      <p className="text-white tracking-light text-4xl font-bold leading-tight">{value}</p>
      <p className={`${trendColor} text-base font-medium leading-normal`}>{trend}</p>
    </div>
  );
};

export default StatsCard;
