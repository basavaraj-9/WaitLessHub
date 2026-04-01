import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);

  const load = async () => {
    try {
      const res = await api.get('/admin/analytics');
      setAnalytics(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!analytics) {
    return <div className="text-xs text-slate-500">Loading analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Analytics</h1>
        <p className="mt-1 text-xs text-slate-500">
          Monitor queue performance, usage, and system load.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-xs text-slate-500">Total Users</p>
          <p className="mt-2 text-2xl font-semibold">{analytics.usersCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Total Doctors</p>
          <p className="mt-2 text-2xl font-semibold">{analytics.doctorsCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Total Appointments</p>
          <p className="mt-2 text-2xl font-semibold">{analytics.appointmentsCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Tokens Issued</p>
          <p className="mt-2 text-2xl font-semibold">{analytics.tokensCount}</p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Waiting Tokens</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {analytics.waitingTokens}
          </p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Completed Tokens</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-600">
            {analytics.completedTokens}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;

