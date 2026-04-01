import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { useSocket } from '../context/SocketContext.jsx';

const DoctorAvailabilityPage = () => {
  const [doctors, setDoctors] = useState([]);
  const { socket } = useSocket();

  const loadDoctors = async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    if (!socket) return;
    const onStatusUpdated = () => {
      loadDoctors();
    };
    socket.on('doctor_status_updated', onStatusUpdated);
    return () => {
      socket.off('doctor_status_updated', onStatusUpdated);
    };
  }, [socket]);

  const statusBadge = (status) => {
    const base = 'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ';
    switch (status) {
      case 'Available':
        return base + 'bg-emerald-50 text-emerald-700';
      case 'Busy':
        return base + 'bg-amber-50 text-amber-700';
      case 'On break':
        return base + 'bg-sky-50 text-sky-700';
      default:
        return base + 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Doctor Availability</h1>
          <p className="mt-1 text-xs text-slate-500">
            Check real-time availability before booking your token.
          </p>
        </div>
        <button onClick={loadDoctors} className="btn-primary text-xs">
          Refresh
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {doctors.map((d) => (
          <div key={d._id} className="card space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{d.name}</p>
                <p className="text-xs text-slate-500">
                  {d.specialization} · {d.department?.name}
                </p>
              </div>
              <span className={statusBadge(d.availability_status)}>{d.availability_status}</span>
            </div>
            {d.working_hours?.start && d.working_hours?.end && (
              <p className="text-[11px] text-slate-500">
                Working hours: {d.working_hours.start} - {d.working_hours.end}
              </p>
            )}
          </div>
        ))}
        {doctors.length === 0 && (
          <div className="card text-xs text-slate-500">No doctors configured yet.</div>
        )}
      </div>
    </div>
  );
};

export default DoctorAvailabilityPage;

