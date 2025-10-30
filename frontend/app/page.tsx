'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getUsers, getScales, getSurveys, User, Scale, Survey } from '@/lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    activeStudies: 12,
    totalParticipants: 1486,
    completionRate: 88,
    newSubmissions: 32,
  });

  const [studies, setStudies] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFABMenu, setShowFABMenu] = useState(false);
  const [showCreateScaleModal, setShowCreateScaleModal] = useState(false);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [showCreateSurveyModal, setShowCreateSurveyModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [surveys] = await Promise.all([getSurveys(1, 3)]);
        setStudies(surveys);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* PageHeading */}
          <div className="flex flex-wrap justify-between items-center gap-3 mb-8">
            <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Dashboard</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="flex flex-col gap-2 rounded-xl p-6 glassmorphic-card">
              <p className="text-white/80 text-base font-medium leading-normal">Active Studies</p>
              <p className="text-white tracking-light text-4xl font-bold leading-tight">{stats.activeStudies}</p>
              <p className="text-[#1aff8f] text-base font-medium leading-normal">+2% this week</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 glassmorphic-card">
              <p className="text-white/80 text-base font-medium leading-normal">Total Participants</p>
              <p className="text-white tracking-light text-4xl font-bold leading-tight">{stats.totalParticipants}</p>
              <p className="text-[#1aff8f] text-base font-medium leading-normal">+5% this week</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 glassmorphic-card">
              <p className="text-white/80 text-base font-medium leading-normal">Completion Rate</p>
              <p className="text-white tracking-light text-4xl font-bold leading-tight">{stats.completionRate}%</p>
              <p className="text-[#ff9062] text-base font-medium leading-normal">-1% this week</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 glassmorphic-card">
              <p className="text-white/80 text-base font-medium leading-normal">New Submissions</p>
              <p className="text-white tracking-light text-4xl font-bold leading-tight">{stats.newSubmissions}</p>
              <p className="text-[#1aff8f] text-base font-medium leading-normal">+8% this week</p>
            </div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-3 grid-rows-3 gap-6">
            {/* Ongoing Studies Table */}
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

            {/* Real-time Activity Feed */}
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

            {/* Participant Demographics */}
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
                  <span className="text-white text-3xl font-bold">1486</span>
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

            {/* Quick Access */}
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
          </div>
        </div>

        {/* Floating Action Button with Menu */}
        <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3">
          {showFABMenu && (
            <>
              <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Create New Survey</span>
                <button
                  onClick={() => {
                    setShowCreateSurveyModal(true);
                    setShowFABMenu(false);
                  }}
                  className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg hover:bg-green-500 transition-colors"
                >
                  <span className="material-symbols-outlined">science</span>
                </button>
              </div>
              <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Add New User</span>
                <button
                  onClick={() => {
                    setShowCreateUserModal(true);
                    setShowFABMenu(false);
                  }}
                  className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg hover:bg-cyan-500 transition-colors"
                >
                  <span className="material-symbols-outlined">person_add</span>
                </button>
              </div>
              <div className="flex items-center gap-3 animate-[fadeIn_0.3s_ease-in-out]">
                <span className="bg-black/70 text-white text-sm px-3 py-2 rounded-lg">Create New Scale</span>
                <button
                  onClick={() => {
                    setShowCreateScaleModal(true);
                    setShowFABMenu(false);
                  }}
                  className="w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center shadow-lg hover:bg-orange-500 transition-colors"
                >
                  <span className="material-symbols-outlined">psychology</span>
                </button>
              </div>
            </>
          )}
          <button
            onClick={() => setShowFABMenu(!showFABMenu)}
            className={`w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 hover:bg-purple-600 transition-all duration-200 ${
              showFABMenu ? 'rotate-45' : ''
            }`}
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>

        {/* Modals */}
        {showCreateScaleModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
              <h2 className="text-white text-2xl font-bold mb-4">Create New Scale</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Scale Title" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
                <textarea placeholder="Description" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary h-24" />
                <select className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select Category</option>
                  <option value="psychological">Psychological</option>
                  <option value="medical">Medical</option>
                  <option value="behavioral">Behavioral</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowCreateScaleModal(false)} className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">Cancel</button>
                <button onClick={() => { alert('Scale will be created!'); setShowCreateScaleModal(false); }} className="flex-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white transition-colors">Create</button>
              </div>
            </div>
          </div>
        )}

        {showCreateUserModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
              <h2 className="text-white text-2xl font-bold mb-4">Add New User</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
                <input type="email" placeholder="Email" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
                <select className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select Role</option>
                  <option value="researcher">Researcher</option>
                  <option value="doctor">Doctor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowCreateUserModal(false)} className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">Cancel</button>
                <button onClick={() => { alert('User will be created!'); setShowCreateUserModal(false); }} className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-90 text-white transition-opacity">Create</button>
              </div>
            </div>
          </div>
        )}

        {showCreateSurveyModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
              <h2 className="text-white text-2xl font-bold mb-4">Create New Survey</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Survey Title" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
                <textarea placeholder="Description" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary h-24" />
                <input type="number" placeholder="Target Participants" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowCreateSurveyModal(false)} className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">Cancel</button>
                <button onClick={() => { alert('Survey will be created!'); setShowCreateSurveyModal(false); }} className="flex-1 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white transition-colors">Create</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
