import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const QueueStatusPage = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStatus = async () => {
    setLoading(true);
    try {
      const res = await api.get('/tokens/status');
      setTokens(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">My Queue Status</h1>
          <p className="mt-1 text-xs text-slate-500">
            Track your active tokens, statuses, and estimated waiting times.
          </p>
        </div>
        <button onClick={loadStatus} className="btn-primary text-xs">
          Refresh
        </button>
      </div>
      <div className="space-y-3">
        {loading && <div className="text-xs text-slate-500">Loading...</div>}
        {!loading && tokens.length === 0 && (
          <div className="card text-xs text-slate-500">You have no active tokens.</div>
        )}
        {tokens.map((t) => (
          <div key={t._id} className="card flex flex-col justify-between gap-2 sm:flex-row">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Token #{t.token_number} · {t.priority}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Doctor: {t.doctor_id?.name} ({t.doctor_id?.specialization})
              </p>
            </div>
            <div className="flex items-end gap-4">
              <div className="text-right text-xs text-slate-500">
                <p>
                  Status:{' '}
                  <span className="font-semibold text-slate-700">
                    {t.status}
                  </span>
                </p>
                <p>
                  Est. wait:{' '}
                  <span className="font-semibold">
                    {t.estimated_wait_time_minutes ?? '—'} min
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueueStatusPage;

