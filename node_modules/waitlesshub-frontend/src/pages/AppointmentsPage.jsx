import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    doctorId: '',
    appointmentDate: '',
    followupDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [apptRes, docRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/doctors')
      ]);
      setAppointments(apptRes.data);
      setDoctors(docRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.doctorId || !form.appointmentDate) {
      setError('Doctor and appointment date are required.');
      return;
    }
    setLoading(true);
    try {
      await api.post('/appointments', {
        doctorId: form.doctorId,
        appointmentDate: form.appointmentDate,
        followupDate: form.followupDate || undefined
      });
      setForm({ doctorId: '', appointmentDate: '', followupDate: '' });
      await loadData();
    } catch (e) {
      console.error(e);
      setError(e.response?.data?.message || 'Failed to create appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Appointments</h1>
          <p className="mt-1 text-xs text-slate-500">
            Schedule new visits and view upcoming and past appointments.
          </p>
        </div>
        <button onClick={loadData} className="btn-primary text-xs">
          Refresh
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="card space-y-3">
          {error && (
            <div className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
          )}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Doctor</label>
            <select
              name="doctorId"
              value={form.doctorId}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            >
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name} · {d.specialization}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Appointment Date &amp; Time
            </label>
            <input
              type="datetime-local"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Follow-up Date (optional)
            </label>
            <input
              type="date"
              name="followupDate"
              value={form.followupDate}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary text-xs">
            {loading ? 'Saving...' : 'Create Appointment'}
          </button>
        </form>

        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">My Appointments</h2>
          <div className="space-y-2 text-xs text-slate-600 max-h-96 overflow-y-auto pr-1">
            {appointments.map((a) => (
              <div
                key={a._id}
                className="rounded-md border border-slate-100 px-3 py-2 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">
                    {a.doctor_id?.name} · {a.doctor_id?.specialization}
                  </p>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                    {a.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Appointment:{' '}
                  {a.appointment_date && new Date(a.appointment_date).toLocaleString()}
                </p>
                {a.followup_date && (
                  <p className="text-[11px] text-slate-500">
                    Follow-up:{' '}
                    {a.followup_date && new Date(a.followup_date).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
            {appointments.length === 0 && (
              <p className="text-xs text-slate-500">No appointments yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;

