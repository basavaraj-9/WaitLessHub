import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const getDepartmentIcon = (name) => {
  if (name.toLowerCase().includes('cardio')) return '🫀';
  if (name.toLowerCase().includes('neuro')) return '🧠';
  if (name.toLowerCase().includes('ortho')) return '🦴';
  if (name.toLowerCase().includes('derma')) return '🧴';
  if (name.toLowerCase().includes('pediatric')) return '👶';
  return '🏥';
};

const TokenBookingPage = () => {
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch departments on mount
  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const res = await api.get('/departments');
        setDepartments(res.data);
      } catch (e) {
        console.error(e);
        setError('Failed to load departments');
      }
    };
    loadDepartments();
  }, []);

  // Fetch doctors dynamically when selectedDepartment changes
  useEffect(() => {
    const loadDoctors = async () => {
      if (!selectedDepartment) {
        setDoctors([]);
        return;
      }
      try {
        const res = await api.get(`/doctors?departmentId=${selectedDepartment}`);
        setDoctors(res.data);
      } catch (e) {
        console.error(e);
        setError('Failed to load doctors');
      }
    };
    loadDoctors();
    setSelectedDoctor(''); // Reset selected doctor when department changes
  }, [selectedDepartment]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setToken(null);
    if (!selectedDoctor) {
      setError('Please select a doctor.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/tokens/generate', {
        doctorId: selectedDoctor,
        priority
      });
      setToken(res.data);
    } catch (e) {
      console.error(e);
      setError(e.response?.data?.message || 'Failed to generate token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Book Token</h1>
          <p className="mt-1 text-xs text-slate-500">
            Choose doctor, set priority, and generate your digital token with QR code.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleGenerate} className="card space-y-4">
          {error && (
            <div className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
          )}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            >
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>
                  {getDepartmentIcon(d.name)} {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Doctor</label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 disabled:bg-slate-50 disabled:text-slate-500"
              required
              disabled={!selectedDepartment || doctors.length === 0}
            >
              <option value="">
                {selectedDepartment
                  ? doctors.length > 0
                    ? 'Select doctor'
                    : 'No doctors available'
                  : 'Select department first'}
              </option>
              {doctors.map((d) => {
                // If the app gets real-time queue full data in the future, check real queueLimitPerHour here
                const disabled = d.availability_status === 'Not available';
                const statusIndicator = d.availability_status === 'Available' ? '🟢' : '🔴';
                
                return (
                  <option key={d._id} value={d._id} disabled={disabled}>
                    {statusIndicator} {d.name} · {d.specialization} ({d.queueLimitPerHour ? `Limit ${d.queueLimitPerHour}/hr` : d.availability_status})
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="Emergency">Emergency</option>
              <option value="Senior Citizen">Senior Citizen</option>
              <option value="Appointment">Appointment</option>
              <option value="Normal">Normal</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Generating...' : 'Generate Token'}
          </button>
        </form>
        {token && (
          <div className="card">
            <h2 className="text-sm font-semibold text-slate-900">Your Token</h2>
            <p className="mt-1 text-xs text-slate-500">
              Show this QR code at the counter to check in. You will receive voice alerts as your
              turn approaches.
            </p>
            <div className="mt-4 flex flex-col items-center gap-3">
              <div className="rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-700">
                Token #{token.token_number} · {token.priority}
              </div>
              {token.qr_code_url && (
                <img
                  src={token.qr_code_url}
                  alt="Token QR"
                  className="mt-2 h-40 w-40 rounded-lg border border-slate-200 bg-white p-2 shadow"
                />
              )}
              <p className="mt-2 text-xs text-slate-600">
                Estimated waiting time:{' '}
                <span className="font-semibold">
                  {token.estimated_wait_time_minutes ?? '—'} minutes
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TokenBookingPage;

