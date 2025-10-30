'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getScale, getScaleItems, Scale, ScaleItem } from '@/lib/api';

export default function ScaleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [scale, setScale] = useState<Scale | null>(null);
  const [scaleItems, setScaleItems] = useState<ScaleItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const scaleId = parseInt(params.id as string);
        const [scaleData, items] = await Promise.all([
          getScale(scaleId),
          getScaleItems(scaleId),
        ]);
        setScale(scaleData);
        setScaleItems(items);
      } catch (error) {
        console.error('Error fetching scale:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchData();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-dark">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!scale) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-dark">
        <div className="text-white text-xl">Scale not found</div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full bg-background-dark text-white">
      <Sidebar />

      <main className="flex-grow p-6 sm:p-10 lg:p-12 overflow-y-auto">
        <div className="mx-auto max-w-screen-2xl">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Panel (70%) */}
            <div className="w-full lg:w-[70%] space-y-8">
              {/* Metadata Section */}
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => router.back()}
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <span className="material-symbols-outlined text-white">arrow_back</span>
                    </button>
                    <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Edit Scale</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white/80 text-base font-medium leading-normal pb-2">Scale Title</p>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-white/20 bg-white/5 focus:border-primary h-14 placeholder:text-white/40 p-[15px] text-base font-normal leading-normal"
                      defaultValue={scale.title}
                    />
                  </label>
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-white/80 text-base font-medium leading-normal pb-2">Description</p>
                    <textarea
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-white/20 bg-white/5 focus:border-primary min-h-36 placeholder:text-white/40 p-[15px] text-base font-normal leading-normal"
                      defaultValue={scale.description}
                    />
                  </label>
                  <div>
                    <p className="text-white/80 text-base font-medium leading-normal pb-3">Category</p>
                    <div className="flex gap-3 flex-wrap">
                      <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-md bg-white/10 pl-4 pr-3">
                        <p className="text-white text-sm font-medium leading-normal">{scale.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Question List */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Questions ({scaleItems.length})
                </h3>
                {scaleItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-white/5 backdrop-blur-md border border-white/20 rounded-xl p-5 group cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex items-center gap-2 text-white/50">
                        <span className="material-symbols-outlined">drag_indicator</span>
                        <span className="font-bold text-lg">{index + 1}.</span>
                      </div>
                      <div className="flex-grow">
                        <p className="text-white font-medium">{item.question_text}</p>
                        <div className="mt-3 flex items-center gap-2 text-sm text-white/70">
                          <span className="material-symbols-outlined text-base">radio_button_checked</span>
                          <span>{item.question_type}</span>
                          {item.required && (
                            <span className="ml-2 text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded">
                              Required
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 rounded-md hover:bg-white/10 transition-colors">
                          <span className="material-symbols-outlined">content_copy</span>
                        </button>
                        <button className="p-2 rounded-md hover:bg-red-500/20 text-red-400 transition-colors">
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Question Form */}
                <div className="border border-dashed border-white/20 rounded-xl p-5">
                  <div className="space-y-4">
                    <label className="flex flex-col min-w-40 flex-1">
                      <p className="text-white/80 text-base font-medium leading-normal pb-2">New Question Text</p>
                      <input
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-white/20 bg-white/5 focus:border-primary h-14 placeholder:text-white/40 p-[15px] text-base font-normal leading-normal"
                        placeholder="E.g., How often do you feel stressed?"
                      />
                    </label>
                    <div className="flex justify-end gap-3">
                      <button className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-white/10 hover:bg-white/20 transition-colors text-white text-sm font-bold leading-normal">
                        Cancel
                      </button>
                      <button className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal gap-2">
                        <span className="material-symbols-outlined text-xl">add</span>
                        Add Question
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel (30%) */}
            <div className="w-full lg:w-[30%]">
              <div className="sticky top-10">
                <div className="bg-white/5 backdrop-blur-md border border-white/20 rounded-xl p-6 space-y-6">
                  <h3 className="text-xl font-bold text-white tracking-tight">Actions</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/70">Status</span>
                    <span
                      className={`${
                        scale.published ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                      } font-medium px-2.5 py-0.5 rounded-full`}
                    >
                      {scale.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/70">Version</span>
                    <span className="text-white">{scale.version}</span>
                  </div>
                  <div className="border-t border-white/10"></div>
                  <div className="space-y-3">
                    <button className="flex w-full items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary hover:bg-primary/90 transition-colors text-white text-base font-bold leading-normal tracking-wide">
                      Save Changes
                    </button>
                    <button className="flex w-full items-center justify-center overflow-hidden rounded-lg h-12 px-4 border border-white/20 bg-transparent hover:bg-white/10 transition-colors text-white text-base font-medium leading-normal">
                      Preview Scale
                    </button>
                    <button className="flex w-full items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-white/10 hover:bg-white/20 transition-colors text-white text-base font-medium leading-normal">
                      {scale.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button className="flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-4 text-white/60 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium leading-normal">
                      <span className="material-symbols-outlined text-lg">history</span>
                      <span>View History</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
