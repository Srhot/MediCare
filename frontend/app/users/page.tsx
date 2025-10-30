'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getUsers, User } from '@/lib/api';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = filter === 'All' ? users : users.filter((user) => user.role === filter.toLowerCase());

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'researcher':
        return 'bg-purple-500/20 text-purple-300';
      case 'doctor':
        return 'bg-green-500/20 text-green-300';
      case 'admin':
        return 'bg-orange-500/20 text-orange-300';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  const getAvatarRing = (role: string) => {
    switch (role) {
      case 'researcher':
        return 'ring-2 ring-purple-500';
      case 'doctor':
        return 'ring-2 ring-green-500';
      case 'admin':
        return 'ring-2 ring-orange-500';
      default:
        return 'ring-2 ring-gray-500';
    }
  };

  return (
    <div className="relative flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h1 className="text-white text-5xl font-black tracking-tighter">User Management</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 text-white text-sm font-bold leading-normal tracking-wide bg-gradient-to-r from-purple-600 to-cyan-500 shadow-lg hover:shadow-cyan-500/50 transition-shadow"
          >
            <span className="material-symbols-outlined mr-2">add</span>
            <span className="truncate">Add New User</span>
          </button>
        </header>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-grow">
            <label className="relative flex flex-col min-w-40 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-12 bg-[#252525] border border-black">
                <div className="text-gray-400 flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-gray-500 px-4 text-base font-normal"
                  placeholder="Search by name, email, or ID..."
                />
              </div>
            </label>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {['All', 'Researchers', 'Doctors', 'Admins'].map((filterOption) => (
              <div
                key={filterOption}
                onClick={() => setFilter(filterOption === 'Researchers' ? 'researcher' : filterOption === 'Doctors' ? 'doctor' : filterOption === 'Admins' ? 'admin' : 'All')}
                className={`flex h-10 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-lg px-4 transition-all ${
                  filter === (filterOption === 'Researchers' ? 'researcher' : filterOption === 'Doctors' ? 'doctor' : filterOption === 'Admins' ? 'admin' : 'All')
                    ? 'bg-[#3a3a3a] text-white shadow-[0_0_15px_2px_rgba(138,43,226,0.5)]'
                    : 'bg-[#252525] text-gray-300 hover:bg-[#3a3a3a]'
                }`}
              >
                <p className="text-sm font-medium">{filterOption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-white text-xl">Loading users...</div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-[#252525] border border-black">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-black/20">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                      User Info
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                      Joined
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-400 uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/50">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-[#2a2a2a] transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-1"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-4">
                          <div
                            className={`size-10 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-cyan-500 text-white font-bold ${getAvatarRing(
                              user.role
                            )}`}
                          >
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-white">{user.name}</div>
                            <div className="text-sm text-gray-400">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(
                            user.role
                          )}`}
                        >
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                        {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-4">
                          <button
                            onClick={() => alert(`Edit user: ${user.name}\n\nThis will open an edit modal (to be implemented)`)}
                            className="text-gray-400 hover:text-white transition-colors"
                          >
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${user.name}?`)) {
                                alert('Delete functionality will be implemented!');
                              }
                            }}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create User Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
              <h2 className="text-white text-2xl font-bold mb-4">Add New User</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <select className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select Role</option>
                  <option value="researcher">Researcher</option>
                  <option value="doctor">Doctor</option>
                  <option value="admin">Admin</option>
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
                    alert('User creation will be implemented!');
                    setShowCreateModal(false);
                  }}
                  className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-90 text-white transition-opacity"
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
