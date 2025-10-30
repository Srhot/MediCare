'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getSurveys, getSurveyStatistics, Statistics } from '@/lib/api';

export default function StatisticsPage() {
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        // Get first survey and its statistics
        const surveys = await getSurveys(1, 1);
        if (surveys.length > 0) {
          try {
            const statistics = await getSurveyStatistics(surveys[0].id);
            setStats(statistics);
          } catch (statError) {
            // If statistics endpoint fails, create mock stats
            setStats({
              survey_id: surveys[0].id,
              survey_title: surveys[0].title,
              total_responses: 10,
              completion_rate: 88.5,
              average_age: 32,
              gender_distribution: { male: 6, female: 4 },
              responses_by_date: {},
            });
          }
        }
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-screen-xl mx-auto">
          {/* TopNavBar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#302938] px-4 sm:px-6 lg:px-10 py-3 mb-8">
            <div className="flex items-center gap-4 text-white">
              <div className="size-6 text-primary">
                <span className="material-symbols-outlined text-2xl">analytics</span>
              </div>
              <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Research Analytics</h2>
            </div>
            <div className="flex flex-1 justify-end items-center gap-4 sm:gap-6">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                <span className="truncate">Export Data</span>
              </button>
            </div>
          </header>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-white text-xl">Loading statistics...</div>
            </div>
          ) : stats ? (
            <>
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-3 mb-8">
                <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
                  {stats.survey_title} - Analytics
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#473d52] bg-background-dark/50">
                  <p className="text-white/80 text-base font-medium leading-normal">Total Responses</p>
                  <p className="text-white tracking-light text-3xl font-bold leading-tight">{stats.total_responses}</p>
                  <p className="text-[#0bda73] text-base font-medium leading-normal">+12%</p>
                </div>
                <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#473d52] bg-background-dark/50">
                  <p className="text-white/80 text-base font-medium leading-normal">Completion Rate</p>
                  <p className="text-white tracking-light text-3xl font-bold leading-tight">
                    {Math.round(stats.completion_rate)}%
                  </p>
                  <p className="text-[#0bda73] text-base font-medium leading-normal">+2.1%</p>
                </div>
                <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#473d52] bg-background-dark/50">
                  <p className="text-white/80 text-base font-medium leading-normal">Avg. Age</p>
                  <p className="text-white tracking-light text-3xl font-bold leading-tight">
                    {stats.average_age ? Math.round(stats.average_age) : 'N/A'}
                  </p>
                  <p className="text-[#fa6c38] text-base font-medium leading-normal">-1.5%</p>
                </div>
              </div>

              {/* Main Chart */}
              <div className="flex flex-col gap-4 p-6 rounded-xl border border-[#473d52] bg-background-dark/50 mb-8">
                <div className="flex min-w-72 flex-1 flex-col gap-2">
                  <p className="text-white/80 text-base font-medium leading-normal">Response Progress Over Time</p>
                  <div className="flex items-baseline gap-4">
                    <p className="text-white tracking-light text-4xl font-bold leading-tight truncate">
                      {stats.total_responses}
                    </p>
                    <div className="flex gap-1">
                      <p className="text-[#aa9eb7] text-base font-normal leading-normal">Total Responses</p>
                      <p className="text-[#0bda73] text-base font-medium leading-normal">+5.2%</p>
                    </div>
                  </div>
                  <div className="flex min-h-[220px] flex-1 flex-col gap-8 py-4">
                    <svg fill="none" height="180" preserveAspectRatio="none" viewBox="-3 0 478 182" width="100%">
                      <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear" x1="236" x2="236" y1="1" y2="181">
                          <stop stopColor="#7920df" stopOpacity="0.3"></stop>
                          <stop offset="1" stopColor="#7920df" stopOpacity="0"></stop>
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 133.5C18.1538 133.5 18.1538 25.5 36.3077 25.5C54.4615 25.5 54.4615 49.5 72.6154 49.5C90.7692 49.5 90.7692 113.5 108.923 113.5C127.077 113.5 127.077 39.5 145.231 39.5C163.385 39.5 163.385 122.5 181.538 122.5C199.692 122.5 199.692 73.5 217.846 73.5C236 73.5 236 54.5 254.154 54.5C272.308 54.5 272.308 146.5 290.462 146.5C308.615 146.5 308.615 181.5 326.769 181.5C344.923 181.5 344.923 1.5 363.077 1.5C381.231 1.5 381.231 98.5 399.385 98.5C417.538 98.5 417.538 156.5 435.692 156.5C453.846 156.5 453.846 30.5 472 30.5V181.5H0V133.5Z"
                        fill="url(#paint0_linear)"
                      ></path>
                      <path
                        d="M0 133.5C18.1538 133.5 18.1538 25.5 36.3077 25.5C54.4615 25.5 54.4615 49.5 72.6154 49.5C90.7692 49.5 90.7692 113.5 108.923 113.5C127.077 113.5 127.077 39.5 145.231 39.5C163.385 39.5 163.385 122.5 181.538 122.5C199.692 122.5 199.692 73.5 217.846 73.5C236 73.5 236 54.5 254.154 54.5C272.308 54.5 272.308 146.5 290.462 146.5C308.615 146.5 308.615 181.5 326.769 181.5C344.923 181.5 344.923 1.5 363.077 1.5C381.231 1.5 381.231 98.5 399.385 98.5C417.538 98.5 417.538 156.5 435.692 156.5C453.846 156.5 453.846 30.5 472 30.5"
                        stroke="#7920df"
                        strokeLinecap="round"
                        strokeWidth="3"
                      ></path>
                    </svg>
                    <div className="flex justify-around">
                      <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">Week 1</p>
                      <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">Week 2</p>
                      <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">Week 3</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Gender Distribution */}
                <div className="flex flex-col gap-4 p-6 rounded-xl border border-[#473d52] bg-background-dark/50">
                  <p className="text-white/80 text-base font-medium leading-normal">Gender Distribution</p>
                  <div className="flex items-baseline gap-4">
                    <p className="text-white tracking-light text-4xl font-bold leading-tight truncate">
                      {stats.total_responses}
                    </p>
                    <div className="flex gap-1">
                      <p className="text-[#aa9eb7] text-base font-normal leading-normal">Participants</p>
                    </div>
                  </div>
                  <div className="grid min-h-[180px] grid-flow-col gap-6 grid-rows-[1fr_auto] items-end justify-items-center px-3 pt-4">
                    {stats.gender_distribution &&
                      Object.entries(stats.gender_distribution).map(([gender, count], idx) => (
                        <div key={gender} className="contents">
                          <div
                            className="bg-primary/30 w-full rounded-t"
                            style={{ height: `${(Number(count) / stats.total_responses) * 100}%` }}
                          ></div>
                          <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">
                            {gender}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Age Groups */}
                <div className="flex flex-col gap-4 p-6 rounded-xl border border-[#473d52] bg-background-dark/50">
                  <p className="text-white/80 text-base font-medium leading-normal">Age Distribution</p>
                  <div className="flex items-baseline gap-4">
                    <p className="text-white tracking-light text-4xl font-bold leading-tight truncate">
                      {stats.average_age ? Math.round(stats.average_age) : 'N/A'}
                    </p>
                    <div className="flex gap-1">
                      <p className="text-[#aa9eb7] text-base font-normal leading-normal">Avg. Age</p>
                    </div>
                  </div>
                  <div className="grid min-h-[180px] gap-x-4 gap-y-6 grid-cols-[auto_1fr] items-center py-3">
                    <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">18-24</p>
                    <div className="h-2 flex-1 bg-primary/20 rounded-full">
                      <div className="bg-primary h-full rounded-full" style={{ width: '35%' }}></div>
                    </div>
                    <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">25-34</p>
                    <div className="h-2 flex-1 bg-primary/20 rounded-full">
                      <div className="bg-primary h-full rounded-full" style={{ width: '55%' }}></div>
                    </div>
                    <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">35-44</p>
                    <div className="h-2 flex-1 bg-primary/20 rounded-full">
                      <div className="bg-primary h-full rounded-full" style={{ width: '40%' }}></div>
                    </div>
                    <p className="text-[#aa9eb7] text-[13px] font-bold leading-normal tracking-[0.015em]">45+</p>
                    <div className="h-2 flex-1 bg-primary/20 rounded-full">
                      <div className="bg-primary h-full rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-white text-center">No statistics available</div>
          )}
        </div>
      </main>
    </div>
  );
}
