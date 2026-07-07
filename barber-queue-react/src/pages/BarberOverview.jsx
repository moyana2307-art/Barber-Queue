import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Scissors, Calendar, Users, DollarSign, BarChart3, Clock, Plus, User, Bell, LogOut
} from 'lucide-react';

export default function BarberOverview() {
  const navigate = useNavigate();
  const { state, logout } = useApp();

  const navItems = [
    { label: 'Dashboard', path: '/barber/dashboard', icon: BarChart3 },
    { label: 'Session Timer', path: '/barber/timer', icon: Clock },
    { label: 'Add Walk-In', path: '/barber/walkin', icon: Plus },
    { label: 'My Profile', path: '/barber/profile', icon: User }
  ];

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <div className="brand-header">
          <div className="brand-icon-small">
            <Scissors size={18} color="var(--accent-gold)" />
          </div>
          <div>
            <h3 className="brand-name-small">Kings Fade Studio</h3>
            <p className="brand-date">Today &bull; Jul 7, 2026</p>
          </div>
        </div>
        <div className="notif-badge" style={{ fontSize: 20, cursor: 'pointer' }}>
          <Bell size={20} />
        </div>
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <div className="admin-metric-grid">
          <div className="admin-metric-card">
            <div className="metric-icon">
              <Calendar size={22} color="var(--accent-gold)" />
            </div>
            <div className="metric-value gradient-text">{state.todayBookings}</div>
            <div className="metric-label">Today's Bookings</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-icon">
              <Users size={22} color="var(--accent-gold)" />
            </div>
            <div className="metric-value gradient-text">{state.waitingQueue}</div>
            <div className="metric-label">Waiting</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-icon">
              <DollarSign size={22} color="var(--accent-gold)" />
            </div>
            <div className="metric-value gradient-text">${state.todayEarnings}</div>
            <div className="metric-label">Earnings</div>
          </div>
        </div>

        <div className="section-header">
          <h4 className="section-title">Management</h4>
        </div>

        {navItems.map(({ label, path, icon: Icon }) => (
          <div
            key={label}
            className="nav-lane"
            onClick={() => navigate(path)}
          >
            <span className="flex items-center gap-3">
              <Icon size={18} />
              <span className="lane-label">{label}</span>
            </span>
            <span className="lane-chevron">&rsaquo;</span>
          </div>
        ))}

        <div className="mt-8">
          <div
            className="nav-lane"
            style={{ borderColor: 'var(--red-destructive)', background: 'var(--red-bg)' }}
            onClick={() => { logout(); navigate('/barber/signin'); }}
          >
            <span className="flex items-center gap-3">
              <LogOut size={18} color="var(--red-destructive)" />
              <span className="lane-label" style={{ color: 'var(--red-destructive)' }}>Lock Console</span>
            </span>
            <span className="lane-chevron" style={{ color: 'var(--red-destructive)' }}>&rsaquo;</span>
          </div>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </section>
  );
}
