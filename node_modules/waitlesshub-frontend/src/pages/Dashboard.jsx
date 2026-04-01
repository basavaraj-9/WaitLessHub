import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon, title, description, gradient, delay }) => (
  <div
    className="group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/60 p-6 shadow-2xl shadow-slate-950/60 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-slate-600/60 hover:shadow-primary-500/10"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
      <span className="text-xl">{icon}</span>
    </div>
    <h3 className="text-base font-semibold tracking-tight text-slate-50">
      {title}
    </h3>
    <p className="mt-2 text-sm leading-relaxed text-slate-400">
      {description}
    </p>
    {/* Decorative corner glow */}
    <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (user.role !== 'admin') return;
      try {
        const res = await api.get('/admin/analytics');
        setAnalytics(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, [user.role]);

  const features = [
    {
      icon: '⚡',
      title: 'Real-Time Updates',
      description: 'Get instant notifications when your turn is approaching. Stay informed with live queue position tracking.',
      gradient: 'from-primary-500 to-cyan-400',
    },
    {
      icon: '👥',
      title: 'Multi-Role Access',
      description: 'Separate dashboards for users, operators, and admins — tailored experiences for every stakeholder.',
      gradient: 'from-violet-500 to-fuchsia-400',
    },
    {
      icon: '📊',
      title: 'Analytics & Reports',
      description: 'Track queue performance and optimize service delivery with actionable insights and visual reports.',
      gradient: 'from-emerald-500 to-teal-400',
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security for your data. Built with modern encryption and privacy-first architecture.',
      gradient: 'from-amber-500 to-orange-400',
    },
  ];

  return (
    <div className="space-y-10">
      {/* —— Welcome Header —— */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-300">
            Realtime Queue Overview
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Signed in as{' '}
            <span className="inline-flex items-center rounded-full bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-200">
              {user.role}
            </span>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn-ghost hidden items-center gap-2 sm:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.35)]" />
            Live sync with counters
          </button>
        </div>
      </div>

      {/* —— Admin Analytics Cards —— */}
      {user.role === 'admin' && analytics && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card">
            <p className="text-xs text-slate-400">Users</p>
            <p className="mt-2 text-2xl font-semibold text-slate-50">
              {analytics.usersCount}
            </p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-400">Doctors</p>
            <p className="mt-2 text-2xl font-semibold text-slate-50">
              {analytics.doctorsCount}
            </p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-400">Tokens Issued</p>
            <p className="mt-2 text-2xl font-semibold text-primary-300">
              {analytics.tokensCount}
            </p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-400">Appointments</p>
            <p className="mt-2 text-2xl font-semibold text-emerald-300">
              {analytics.appointmentsCount}
            </p>
          </div>
        </div>
      )}

      {/* —— User Quick Actions —— */}
      {user.role === 'user' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card">
            <h2 className="text-sm font-semibold text-slate-50">Book a new token</h2>
            <p className="mt-1 text-xs text-slate-400">
              Check doctor availability, priority levels, and book your place in the smart queue.
            </p>
          </div>
          <div className="card">
            <h2 className="text-sm font-semibold text-slate-50">View queue status</h2>
            <p className="mt-1 text-xs text-slate-400">
              See your current position, estimated waiting time, and real-time updates.
            </p>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          ✦  HERO BANNER — Digital Queue Management
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900 via-primary-900/30 to-slate-900 p-8 sm:p-10 lg:p-14">
        {/* Background decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-300">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400 shadow-[0_0_6px_2px_rgba(96,165,250,0.5)]" />
            Digital Queue Management for the Modern Era
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
            Eliminate Physical{' '}
            <span className="bg-gradient-to-r from-primary-400 to-emerald-400 bg-clip-text text-transparent">
              Waiting Lines
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Our smart token system transforms how hospitals, colleges, and service centers manage queues — delivering faster service and happier visitors.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/book-token" className="btn-primary">
              Book a Token
            </Link>
            <Link to="/queue-status" className="btn-ghost">
              View Queue Status
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ✦  WHY CHOOSE WAITLESS — Feature Cards
          ═══════════════════════════════════════════════════════════════ */}
      <section>
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-300">
            Why Choose WaitLess?
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
            Everything you need to manage queues
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 80} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ✦  CTA — Ready to Transform
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden rounded-2xl border border-primary-500/30 bg-gradient-to-r from-primary-900/40 via-primary-800/30 to-emerald-900/40 p-8 text-center sm:p-10">
        {/* Animated pulse ring */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-60 w-60 animate-pulse rounded-full bg-primary-500/5 blur-3xl" />
        </div>

        <div className="relative z-10">
          <h2 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
            Ready to Transform Your{' '}
            <span className="bg-gradient-to-r from-primary-400 to-emerald-400 bg-clip-text text-transparent">
              Queue Management?
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
            Join hundreds of institutions already using WaitLess to improve their service delivery and reduce wait times by up to 60%.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/book-token" className="btn-primary">
              Get Started Now
            </Link>
            <Link to="/doctor-availability" className="btn-ghost">
              Explore Doctors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
