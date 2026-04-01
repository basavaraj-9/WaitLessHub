import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const DoctorManagementPage = () => {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: '',
    specialization: '',
    departmentId: '',
    start: '',
    end: ''
  });

  const loadData = async () => {
    try {
      const [deptRes, docRes] = await Promise.all([
        api.get('/admin/departments'),
        api.get('/doctors')
      ]);
      setDepartments(deptRes.data);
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
    try {
      await api.post('/admin/doctors', {
        name: form.name,
        specialization: form.specialization,
        departmentId: form.departmentId,
        working_hours: { start: form.start, end: form.end }
      });
      setForm({ name: '', specialization: '', departmentId: '', start: '', end: '' });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const updateStatus = async (doctorId, status) => {
    try {
      await api.put('/doctors/status', { doctorId, availability_status: status });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Doctor Management</h1>
        <p className="mt-1 text-xs text-slate-500">
          Add new doctors, assign departments, and update availability.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="card space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Specialization</label>
            <input
              name="specialization"
              value={form.specialization}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Department</label>
            <select
              name="departmentId"
              value={form.departmentId}
              onChange={handleChange}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              required
            >
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Start time</label>
              <input
                name="start"
                value={form.start}
                onChange={handleChange}
                placeholder="09:00"
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">End time</label>
              <input
                name="end"
                value={form.end}
                onChange={handleChange}
                placeholder="17:00"
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary text-xs">
            Add Doctor
          </button>
        </form>

        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Doctors</h2>
          <div className="space-y-2 text-xs text-slate-600">
            {doctors.map((d) => (
              <div
                key={d._id}
                className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2"
              >
                <div>
                  <p className="font-medium text-slate-900">{d.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {d.specialization} · {d.department?.name}
                  </p>
                </div>
                <select
                  value={d.availability_status}
                  onChange={(e) => updateStatus(d._id, e.target.value)}
                  className="rounded-md border border-slate-200 px-2 py-1 text-[11px] shadow-sm"
                >
                  <option>Available</option>
                  <option>Busy</option>
                  <option>On break</option>
                  <option>Not available</option>
                </select>
              </div>
            ))}
            {doctors.length === 0 && (
              <p className="text-xs text-slate-500">No doctors configured.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorManagementPage;

