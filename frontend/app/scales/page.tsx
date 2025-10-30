'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getScales, Scale } from '@/lib/api';

export default function ScalesPage() {
  const router = useRouter();
  const [scales, setScales] = useState<Scale[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const fetchScales = async () => {
      try {
        const data = await getScales();
        setScales(data);
      } catch (error) {
        console.error('Error fetching scales:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchScales();
  }, []);

  const filteredScales =
    filter === 'All' ? scales : scales.filter((scale) => scale.category.toLowerCase() === filter.toLowerCase());

  const getCategoryColors = (category: string) => {
    switch (category.toLowerCase()) {
      case 'psychological':
        return {
          border: 'border-purple-500',
          badge: 'bg-purple-500/20 text-purple-300',
          shadow: 'hover:shadow-purple-500/20',
        };
      case 'medical':
        return {
          border: 'border-green-500',
          badge: 'bg-green-500/20 text-green-300',
          shadow: 'hover:shadow-green-500/20',
        };
      case 'behavioral':
        return {
          border: 'border-orange-500',
          badge: 'bg-orange-500/20 text-orange-300',
          shadow: 'hover:shadow-orange-500/20',
        };
      default:
        return {
          border: 'border-gray-500',
          badge: 'bg-gray-500/20 text-gray-300',
          shadow: 'hover:shadow-gray-500/20',
        };
    }
  };

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="flex flex-col md:flex-row flex-wrap justify-between items-center gap-4 p-4 mb-4">
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Scales Library</h1>
            <button
              onClick={() => setShowCreateModal(true)}
              className="relative flex items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] gap-2 group hover:shadow-lg hover:shadow-primary/40 transition-shadow duration-300"
            >
              <div className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined">add</span>
                <span className="truncate">Create New Scale</span>
              </div>
            </button>
          </header>

          {/* Controls: Filter and Search */}
          <div className="flex flex-col sm:flex-row items-center gap-4 px-4 py-3 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-sm -mx-4">
            <div className="flex h-12 flex-1 w-full items-center justify-center rounded-xl bg-[#251D2E] p-1">
              {['All', 'Psychological', 'Medical', 'Behavioral'].map((category) => (
                <label
                  key={category}
                  className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 transition-colors duration-200 ${
                    filter === category
                      ? 'bg-primary shadow-[0_0_8px_rgba(121,32,223,0.5)] text-white'
                      : 'text-gray-400'
                  }`}
                >
                  <span className="truncate">{category}</span>
                  <input
                    type="radio"
                    name="category-filter"
                    value={category}
                    checked={filter === category}
                    onChange={() => setFilter(category)}
                    className="invisible w-0"
                  />
                </label>
              ))}
            </div>
            <label className="flex flex-col h-12 w-full sm:w-auto sm:min-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                <div className="text-gray-400 flex border-none bg-[#251D2E] items-center justify-center pl-4 rounded-l-xl border-r-0">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-[#251D2E] h-full placeholder:text-gray-400 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                  placeholder="Search scales..."
                />
              </div>
            </label>
          </div>

          {/* Masonry Grid */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-white text-xl">Loading scales...</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
              {filteredScales.map((scale) => {
                const colors = getCategoryColors(scale.category);
                return (
                  <div
                    key={scale.id}
                    onClick={() => router.push(`/scales/${scale.id}`)}
                    className={`group flex flex-col gap-4 rounded-xl border-2 ${colors.border} bg-white/5 dark:bg-black/20 p-5 backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl ${colors.shadow} cursor-pointer`}
                  >
                    <div className="flex justify-between items-start">
                      <p className="text-white text-lg font-bold leading-tight">{scale.title}</p>
                      <span className={`text-xs font-semibold ${colors.badge} px-2 py-1 rounded-full`}>
                        {scale.category.charAt(0).toUpperCase() + scale.category.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm font-normal leading-normal line-clamp-3">
                      {scale.description}
                    </p>
                    <div className="border-t border-white/10 pt-3 flex justify-between items-center text-gray-500 text-xs">
                      <span>v{scale.version}</span>
                      <span>
                        {scale.published ? (
                          <span className="text-green-400">Published</span>
                        ) : (
                          <span className="text-yellow-400">Draft</span>
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Create Scale Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
              <h2 className="text-white text-2xl font-bold mb-4">Create New Scale</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Scale Title"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <textarea
                  placeholder="Description"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary h-24"
                />
                <select className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select Category</option>
                  <option value="psychological">Psychological</option>
                  <option value="medical">Medical</option>
                  <option value="behavioral">Behavioral</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert('Scale creation will be implemented!');
                    setShowCreateModal(false);
                  }}
                  className="flex-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white transition-colors"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
