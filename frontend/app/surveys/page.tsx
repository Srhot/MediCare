'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getSurveys, Survey } from '@/lib/api';

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const data = await getSurveys();
        setSurveys(data);
      } catch (error) {
        console.error('Error fetching surveys:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSurveys();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'bg-green-500/20', text: 'text-green-400', icon: 'play_arrow', stroke: '#22c55e' };
      case 'draft':
        return { bg: 'bg-blue-500/20', text: 'text-blue-400', icon: 'edit_note', stroke: '#3b82f6' };
      case 'completed':
        return { bg: 'bg-gray-500/20', text: 'text-gray-400', icon: 'check_circle', stroke: '#9ca3af' };
      default:
        return { bg: 'bg-gray-500/20', text: 'text-gray-400', icon: 'help', stroke: '#9ca3af' };
    }
  };

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* PageHeading */}
          <div className="flex flex-wrap justify-between gap-4 p-4 items-center">
            <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
              Survey Campaign Management
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#302938] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#473d52] transition-colors">
                <span className="truncate">Create New Campaign</span>
              </button>
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="p-4">
            <div className="relative flex items-center gap-2 rounded-lg border border-white/10 bg-[#211c26] p-2 max-w-md">
              <span className="material-symbols-outlined text-[#aa9eb7] pl-2">calendar_today</span>
              <p className="text-white">Date Range:</p>
              <p className="text-primary font-semibold">Oct 5, 2024 - Nov 7, 2024</p>
              <span className="material-symbols-outlined text-[#aa9eb7] ml-auto">expand_more</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4">
            {/* Left Column: Timeline */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              <div className="flex-1 rounded-xl border border-white/10 bg-[#211c26]/50 backdrop-blur-sm p-4">
                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-3">
                  Campaign Timeline
                </h2>
                <div className="grid grid-cols-[40px_1fr] gap-x-2 px-4">
                  {surveys.map((survey, index) => {
                    const statusColors = getStatusColor(survey.status);
                    return (
                      <div key={survey.id} className="contents">
                        <div className="flex flex-col items-center gap-1 pt-3">
                          <div className={statusColors.text}>
                            <span className="material-symbols-outlined">{statusColors.icon}</span>
                          </div>
                          {index < surveys.length - 1 && <div className="w-[1.5px] bg-[#473d52] h-2 grow"></div>}
                        </div>
                        <div className="flex flex-1 flex-col py-3">
                          <p className="text-white text-base font-medium leading-normal">{survey.title}</p>
                          <p className={`${statusColors.text} text-sm font-normal leading-normal`}>
                            Status: {survey.status.charAt(0).toUpperCase() + survey.status.slice(1)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Campaign Cards */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="text-white text-xl">Loading surveys...</div>
                </div>
              ) : (
                surveys.map((survey) => {
                  const statusColors = getStatusColor(survey.status);
                  return (
                    <div
                      key={survey.id}
                      className="flex flex-col gap-3 rounded-xl border-2 border-black bg-white/5 backdrop-blur-md p-4 shadow-lg hover:shadow-primary/20 transition-shadow duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative flex-shrink-0">
                          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" fill="none" r="54" stroke="#302938" strokeWidth="8"></circle>
                            <circle
                              className="transition-all duration-500"
                              cx="60"
                              cy="60"
                              fill="none"
                              r="54"
                              stroke={statusColors.stroke}
                              strokeDasharray="339.29"
                              strokeDashoffset={survey.status === 'active' ? '0' : '339.29'}
                              strokeWidth="8"
                            ></circle>
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className={`material-symbols-outlined ${statusColors.text} text-3xl`}>
                              {statusColors.icon}
                            </span>
                          </div>
                        </div>
                        <div className="flex-grow">
                          <p className="text-[#aa9eb7] text-sm font-normal leading-normal">ID: {survey.id}</p>
                          <p className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">
                            {survey.title}
                          </p>
                          <p className="text-[#aa9eb7] text-base font-normal leading-normal mt-1">
                            {survey.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[#aa9eb7] text-sm font-normal leading-normal">
                          Created: {survey.created_at ? new Date(survey.created_at).toLocaleDateString() : 'N/A'}
                        </p>
                        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-9 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/80 transition-colors">
                          <span className="truncate">
                            {survey.status === 'active' ? 'View Results' : 'Activate'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
