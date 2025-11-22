'use client';

import Sidebar from '@/components/Sidebar';
import LoginScreen from '@/components/auth/LoginScreen';
import { useAuth } from '@/context/AuthContext';
import PatientDashboard from '@/components/dashboard/roles/PatientDashboard';
import DoctorDashboard from '@/components/dashboard/roles/DoctorDashboard';
import AdminDashboard from '@/components/dashboard/roles/AdminDashboard';

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return <LoginScreen />;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'patient':
        return <PatientDashboard />;
      case 'doctor':
        return <DoctorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {renderDashboard()}
        </div>
      </main>
    </div>
  );
}
