import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, User, Check, Clock, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BarberTimer() {
  const navigate = useNavigate();
  const { state, dispatch, completeSession, delaySession } = useApp();
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      dispatch({ type: 'TICK_BARBER' });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [dispatch]);

  const totalSeconds = 625;
  const remaining = Math.max(0, state.activeBarberSecondsLeft);
  const progress = Math.min(1, remaining / totalSeconds);
  const circumference = 2 * Math.PI * 82;
  const offset = circumference * (1 - progress);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/barber/dashboard')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">Session Timer</h3>
        <div style={{ width: 22 }} />
      </div>

      <div className="scroll-area flex flex-col items-center" style={{ paddingTop: 20 }}>
        <div className="mb-4 text-center">
          <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
            Current Client
          </p>
          <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
            style={{
              background: 'var(--surface-cream)',
              border: '3px solid var(--accent-gold)'
            }}>
            <User size={28} style={{ color: 'var(--text-primary)' }} />
          </div>
          <h4 className="text-xl font-bold">{state.activeClientName}</h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{state.activeClientService}</p>
        </div>

        <div className="circular-progress" style={{ margin: '16px auto' }}>
          <svg width="200" height="200" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-gold)" />
                <stop offset="100%" stopColor="var(--accent-gold-light)" />
              </linearGradient>
            </defs>
            <circle className="bg-circle" cx="100" cy="100" r="82" />
            <circle
              className="progress-circle"
              cx="100" cy="100" r="82"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="center-text">
            <div className="time">{formatTime(remaining)}</div>
            <div className="label">Remaining</div>
          </div>
        </div>

        <div className="flex gap-2.5 mb-6">
          <div className="card-cream flex items-center gap-1" style={{ padding: '8px 16px', borderRadius: 'var(--radius-full)' }}>
            <Scissors size={12} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Service: </span>
            <span className="text-xs font-bold">{state.activeClientService.split(' ')[0]}</span>
          </div>
          <div className="card-cream flex items-center gap-1" style={{ padding: '8px 16px', borderRadius: 'var(--radius-full)' }}>
            <Clock size={12} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Started: </span>
            <span className="text-xs font-bold">10:00 AM</span>
          </div>
        </div>

        <div className="flex gap-3 w-full mt-2">
          <Button className="flex-1 gap-2" onClick={completeSession}>
            <Check size={18} />
            Mark Complete
          </Button>
          <Button variant="outline" className="flex-1 gap-2" onClick={delaySession}>
            <Clock size={16} />
            +10 min
          </Button>
        </div>
      </div>
    </section>
  );
}
