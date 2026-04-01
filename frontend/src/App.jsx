import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TokenBookingPage from './pages/TokenBookingPage.jsx';
import QueueStatusPage from './pages/QueueStatusPage.jsx';
import DoctorAvailabilityPage from './pages/DoctorAvailabilityPage.jsx';
import QRTokenPage from './pages/QRTokenPage.jsx';
import AppointmentsPage from './pages/AppointmentsPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import DoctorManagementPage from './pages/DoctorManagementPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import SmartQueueDisplayPage from './pages/SmartQueueDisplayPage.jsx';
import { Layout } from './components/Layout.jsx';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-token"
          element={
            <ProtectedRoute allowedRoles={['user']}>
              <TokenBookingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/queue-status"
          element={
            <ProtectedRoute>
              <QueueStatusPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor-availability"
          element={
            <ProtectedRoute>
              <DoctorAvailabilityPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/qr-token"
          element={
            <ProtectedRoute>
              <QRTokenPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <AppointmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/doctors"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DoctorManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/display"
          element={
            <ProtectedRoute>
              <SmartQueueDisplayPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Layout>
  );
};

export default App;

