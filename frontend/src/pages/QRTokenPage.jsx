import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const QRTokenPage = () => {
  const [tokens, setTokens] = useState([]);

  const load = async () => {
    try {
      const res = await api.get('/tokens/status');
      setTokens(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">My QR Tokens</h1>
          <p className="mt-1 text-xs text-slate-500">
            Show these QR codes at the counter for fast, contactless check-in.
          </p>
        </div>
        <button onClick={load} className="btn-primary text-xs">
          Refresh
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tokens.map((t) => (
          <div key={t._id} className="card space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              Token #{t.token_number} · {t.priority}
            </p>
            <p className="text-[11px] text-slate-500">
              Doctor: {t.doctor_id?.name} ({t.doctor_id?.specialization})
            </p>
            {t.qr_code_url && (
              <img
                src={t.qr_code_url}
                alt="Token QR"
                className="mt-2 h-32 w-32 rounded-lg border border-slate-200 bg-white p-2 shadow"
              />
            )}
          </div>
        ))}
        {tokens.length === 0 && (
          <div className="card text-xs text-slate-500">No active QR tokens.</div>
        )}
      </div>
    </div>
  );
};

export default QRTokenPage;

