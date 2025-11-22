'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useAuth, Role } from '@/context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  if (!user) return null;

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <aside className="flex-shrink-0 w-64 bg-[#191221] p-4 flex flex-col justify-between">
      <div className="flex flex-col gap-8">
        <Link href="/" className="flex items-center gap-3 px-2">
          <span className="material-symbols-outlined text-primary text-3xl">local_hospital</span>
          <h1 className="text-white text-xl font-bold">MediCare Hospital</h1>
        </Link>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <Link
              href="/"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/') ? 'bg-[#342546]' : 'hover:bg-white/10'
                }`}
            >
              <span className={`material-symbols-outlined ${isActive('/') ? 'text-white' : 'text-white/70'}`}>
                dashboard
              </span>
              <p className={`text-sm font-medium leading-normal ${isActive('/') ? 'text-white' : 'text-white/70'}`}>
                Dashboard
              </p>
            </Link>

            <Link
              href="/appointments"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/appointments') ? 'bg-[#342546]' : 'hover:bg-white/10'
                }`}
            >
              <span className={`material-symbols-outlined ${isActive('/appointments') ? 'text-white' : 'text-white/70'}`}>
                calendar_month
              </span>
              <p
                className={`text-sm font-medium leading-normal ${isActive('/appointments') ? 'text-white' : 'text-white/70'}`}
              >
                Appointments
              </p>
            </Link>

            {(user.role === 'admin' || user.role === 'doctor') && (
              <Link
                href="/users"
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/users') ? 'bg-[#342546]' : 'hover:bg-white/10'
                  }`}
              >
                <span className={`material-symbols-outlined ${isActive('/users') ? 'text-white' : 'text-white/70'}`}>
                  groups
                </span>
                <p
                  className={`text-sm font-medium leading-normal ${isActive('/users') ? 'text-white' : 'text-white/70'}`}
                >
                  {user.role === 'doctor' ? 'Patients' : 'Users'}
                </p>
              </Link>
            )}

            <Link
              href="/surveys"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/surveys') ? 'bg-[#342546]' : 'hover:bg-white/10'
                }`}
            >
              <span className={`material-symbols-outlined ${isActive('/surveys') ? 'text-white' : 'text-white/70'}`}>
                description
              </span>
              <p
                className={`text-sm font-medium leading-normal ${isActive('/surveys') ? 'text-white' : 'text-white/70'}`}
              >
                Medical Forms
              </p>
            </Link>

            {/* Scales hidden as requested */}

            {user.role === 'admin' && (
              <>
                <Link
                  href="/statistics"
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive('/statistics') ? 'bg-[#342546]' : 'hover:bg-white/10'
                    }`}
                >
                  <span
                    className={`material-symbols-outlined ${isActive('/statistics') ? 'text-white' : 'text-white/70'}`}
                  >
                    analytics
                  </span>
                  <p
                    className={`text-sm font-medium leading-normal ${isActive('/statistics') ? 'text-white' : 'text-white/70'
                      }`}
                  >
                    Statistics
                  </p>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div
            onClick={() => alert('Settings page\n\nPreferences, notifications, account settings\n(To be implemented)')}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
          >
            <span className="material-symbols-outlined text-white/70">settings</span>
            <p className="text-white/70 text-sm font-medium leading-normal">Settings</p>
          </div>
          <div
            onClick={() => {
              if (confirm('Are you sure you want to log out?')) {
                logout();
              }
            }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
          >
            <span className="material-symbols-outlined text-white/70">logout</span>
            <p className="text-white/70 text-sm font-medium leading-normal">Log Out</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex gap-3 items-center">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAQTwNzgHYRjtrRhXcq_gH3HL7rCmaYIBmiTXLIjH0AHBs2S5h46L_esQf1PctRoB3KVmvDfW1lf0Tsu4pJhidHTyuD1UGag3uiUZj7Y4MOGJufdEB5EVUiJUyrXd_8z0YOIsOrgQUT5NaOvrb4xEU1sxnpM5MzW2jmFaZtmYI_LthPp4mBMi39zO2NLpNo77u6w_lY3mzX8E57Lnz-k_R1lzYmq8hemGm0KcrYCzNWHxnyNdWPvEaTX8m8xfDeqCdEMLHxPsZ_46g")',
              }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-white text-base font-medium leading-normal">{user.name}</h1>
              <p className="text-[#ac95c6] text-sm font-normal leading-normal capitalize">
                {user.role} {user.specialization ? `• ${user.specialization}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
