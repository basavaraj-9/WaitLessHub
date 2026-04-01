import React, { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const SmartQueueDisplayPage = () => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const [doctorId, setDoctorId] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [queue, setQueue] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [estimated, setEstimated] = useState(null);

  const loadDoctors = async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadQueue = async (id) => {
    if (!id) return;
    try {
      const res = await api.get('/queue/current', { params: { doctorId: id } });
      setDoctor(res.data.doctor);
      setQueue(res.data.queue);
      setEstimated(res.data.estimatedWaitingTimeMinutes);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    if (!socket || !doctorId) return;
    socket.emit('join_queue_room', doctorId);

    const onQueueUpdated = (payload) => {
      if (payload.doctorId === doctorId) {
        loadQueue(doctorId);
      }
    };

    const onTokenCalled = (payload) => {
      if (payload.token.doctor_id === doctorId) {
        loadQueue(doctorId);
      }
    };

    socket.on('queue_updated', onQueueUpdated);
    socket.on('token_called', onTokenCalled);

    return () => {
      socket.emit('leave_queue_room', doctorId);
      socket.off('queue_updated', onQueueUpdated);
      socket.off('token_called', onTokenCalled);
    };
  }, [socket, doctorId]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Smart Queue Display</h1>
          <p className="mt-1 text-xs text-slate-500">
            Full-screen friendly view for waiting areas with live token calls.
          </p>
        </div>
        <select
          value={doctorId}
          onChange={(e) => {
            setDoctorId(e.target.value);
            loadQueue(e.target.value);
          }}
          className="rounded-md border border-slate-200 px-3 py-2 text-xs shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">Select doctor</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name} · {d.specialization}
            </option>
          ))}
        </select>
      </div>

      {doctor && (
        <div className="card space-y-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {doctor.name} · {doctor.specialization}
              </p>
              <p className="text-xs text-slate-500">
                Estimated waiting time: {estimated ?? '—'} minutes
              </p>
            </div>
            {['staff', 'admin'].includes(user.role) && (
              <button
                onClick={async () => {
                  try {
                    await api.post('/queue/next', { doctorId });
                  } catch (e) {
                    console.error(e);
                  }
                }}
                className="btn-primary text-xs"
              >
                Call Next Token
              </button>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {queue.slice(0, 6).map((t, index) => (
              <div
                key={t._id}
                className={`flex flex-col items-center justify-center rounded-xl border px-4 py-6 text-center shadow-sm ${
                  index === 0
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  {index === 0 ? 'Now Calling' : `Next ${index}`}
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">
                  #{t.token_number}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">{t.priority}</p>
              </div>
            ))}
            {queue.length === 0 && (
              <div className="col-span-3 text-center text-xs text-slate-500">
                No tokens in queue.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartQueueDisplayPage;

