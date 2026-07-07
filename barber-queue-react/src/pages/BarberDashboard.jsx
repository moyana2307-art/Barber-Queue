import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft, User, Clock, Check, Plus, Users, X, UserCheck, Scissors
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function BarberDashboard() {
  const navigate = useNavigate();
  const { state, dispatch, serveNextClient, completeSession, toggleChair, removeFromQueue } = useApp();
  const barberTimerRef = useRef(null);

  useEffect(() => {
    barberTimerRef.current = setInterval(() => {
      dispatch({ type: 'TICK_BARBER' });
    }, 1000);
    return () => clearInterval(barberTimerRef.current);
  }, [dispatch]);

  const formatTime = (seconds) => {
    if (seconds <= 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/barber/overview')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">Today's Dashboard</h3>
        <span className="flex text-[20px] cursor-pointer" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/barber/profile')}>
          <User size={20} />
        </span>
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <div className="admin-metric-grid">
          <div className="admin-metric-card">
            <div className="metric-label">Upcoming</div>
            <div className="metric-value" style={{ color: 'var(--accent-gold)' }}>{state.upcomingCount}</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-label">In Progress</div>
            <div className="metric-value" style={{ color: 'var(--green-active)' }}>{state.inProgressCount}</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-label">Completed</div>
            <div className="metric-value">{state.completedCount}</div>
          </div>
        </div>

        <div className="card-dark mb-4 flex justify-between items-center" style={{ borderLeft: '3px solid var(--green-active)' }}>
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(34,197,94,0.15)' }}>
              <UserCheck size={22} color="var(--green-active)" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <Badge variant="default" className="text-[9px] px-2 py-0.5 bg-green-500/10 text-green-500">
                  <span className="pulse-dot" style={{ width: 4, height: 4 }} />
                  {' '}In Progress
                </Badge>
              </div>
              <h4 className="text-sm font-bold text-white">{state.activeClientName}</h4>
              <p className="text-xs" style={{ color: '#A1A1AA' }}>{state.activeClientService}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold tabular-nums" style={{ color: 'var(--accent-gold)' }}>
              {state.isServing ? formatTime(state.activeBarberSecondsLeft) : '--:--'}
            </p>
            <Button size="sm" variant="secondary"
              className="mt-1.5 gap-1 text-[11px]"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
              onClick={completeSession}>
              <Check size={14} />
              Complete
            </Button>
          </div>
        </div>

        {state.shopQueue.length > 0 && (
          <Card className="mb-4" style={{ borderLeft: '3px solid var(--accent-gold)' }}>
            <CardContent className="flex items-center gap-3.5 p-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: 'var(--amber-bg)' }}>
                <User size={20} color="var(--accent-gold)" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Up Next
                </p>
                <h4 className="text-sm font-bold">{state.shopQueue[0].name}</h4>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{state.shopQueue[0].service}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="section-header">
          <h4 className="section-title">Queue Line</h4>
          <Badge variant="secondary">{state.shopQueue.length} waiting</Badge>
        </div>

        {state.shopQueue.length === 0 ? (
          <div className="empty-state" style={{ padding: '20px' }}>
            <div className="empty-icon">
              <Scissors size={36} color="var(--text-gray)" />
            </div>
            <h4 className="empty-title text-sm">All Caught Up</h4>
            <p className="empty-desc">No clients waiting &mdash; time to breathe!</p>
          </div>
        ) : (
          <Card className="p-0">
            <CardContent className="p-4">
              {state.shopQueue.map((client, index) => (
                <div key={index} className="flex justify-between items-center py-2.5"
                  style={{ borderBottom: index < state.shopQueue.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: 'var(--surface-cream)', color: 'var(--text-secondary)' }}>
                      {index + 1}
                    </div>
                    <div>
                      <strong className="text-sm">{client.name}</strong>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{client.service} &bull; {client.duration}m</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <Button size="sm" className="gap-1 text-[11px]" onClick={() => serveNextClient(index)}>
                      <UserCheck size={14} />
                      Serve
                    </Button>
                    <Button size="sm" variant="destructive" className="gap-1 text-[11px]" onClick={() => removeFromQueue(index)}>
                      <X size={14} />
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="flex gap-2.5 mt-4">
          <Button variant="secondary" className="flex-1 gap-1.5" onClick={() => navigate('/barber/walkin')}>
            <Plus size={16} />
            Add Walk-In
          </Button>
          <Button variant="outline" className="flex-1 gap-1.5" onClick={() => navigate('/barber/timer')}>
            <Clock size={16} />
            Timer
          </Button>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </section>
  );
}
