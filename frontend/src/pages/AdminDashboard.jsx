import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AdminDashboard = () => {
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState({ name: '', description: '' });

  const loadDepartments = async () => {
    try {
      const res = await api.get('/admin/departments');
      setDepartments(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleCreateDept = async (e) => {
    e.preventDefault();
    if (!newDept.name) return;
    try {
      await api.post('/admin/departments', newDept);
      setNewDept({ name: '', description: '' });
      loadDepartments();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Admin Dashboard</h1>
        <p className="mt-1 text-xs text-slate-500">
          Manage departments, doctors, staff, and monitor smart queues.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Manage Departments</h2>
          <form onSubmit={handleCreateDept} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Name</label>
              <input
                type="text"
                value={newDept.name}
                onChange={(e) => setNewDept((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Description</label>
              <textarea
                value={newDept.description}
                onChange={(e) =>
                  setNewDept((prev) => ({ ...prev, description: e.target.value }))
                }
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                rows={2}
              />
            </div>
            <button type="submit" className="btn-primary text-xs">
              Add Department
            </button>
          </form>
        </div>
        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Existing Departments</h2>
          <div className="space-y-2 text-xs text-slate-600">
            {departments.map((d) => (
              <div
                key={d._id}
                className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2"
              >
                <div>
                  <p className="font-medium text-slate-900">{d.name}</p>
                  {d.description && (
                    <p className="text-[11px] text-slate-500">{d.description}</p>
                  )}
                </div>
              </div>
            ))}
            {departments.length === 0 && (
              <p className="text-xs text-slate-500">No departments created yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

