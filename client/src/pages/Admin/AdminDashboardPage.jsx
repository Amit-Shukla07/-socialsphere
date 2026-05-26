import { useEffect, useState } from 'react';
import Spinner from '../../components/ui/Spinner.jsx';
import * as adminApi from '../../services/adminService.js';
import { formatRelativeTime } from '../../utils/formatDate.js';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await adminApi.getDashboard();
        setStats(data.data.stats);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-container max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <p className="text-sm text-slate-500">Platform overview and recent signups</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card p-6">
          <p className="text-sm text-slate-500">Total users</p>
          <p className="mt-2 text-3xl font-bold">{stats.users}</p>
        </div>
        <div className="surface-card p-6">
          <p className="text-sm text-slate-500">Total posts</p>
          <p className="mt-2 text-3xl font-bold">{stats.posts}</p>
        </div>
      </div>

      <section className="surface-card p-6">
        <h2 className="text-lg font-semibold">Recent users</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Username</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsers.map((user) => (
                <tr key={user._id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="py-3">{user.name}</td>
                  <td className="py-3">@{user.username}</td>
                  <td className="py-3 capitalize">{user.role}</td>
                  <td className="py-3 text-slate-500">{formatRelativeTime(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
