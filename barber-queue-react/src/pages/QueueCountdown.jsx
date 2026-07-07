import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Clock, User, ArrowLeft, Star } from 'lucide-react';
import { formatCountdown, addMinutesToTime } from '../utils/time';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function QueueCountdown() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      dispatch({ type: 'TICK_COUNTDOWN' });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [dispatch]);

  const activeNonCompleted = state.liveQueue.filter(c => c.status !== 'Completed');
  const userIdx = activeNonCompleted.findIndex(c => c.id === state.queuePosition);
  const peopleAhead = activeNonCompleted.filter(c => (c.status === 'Waiting' || c.status === 'In Progress') && c.id !== state.queuePosition);
  const isCurrentlyServed = activeNonCompleted.some(c => c.id === state.queuePosition && c.status === 'In Progress');

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/client/my-booking')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">Your Queue</h3>
        <div style={{ width: 22 }} />
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <Card className="mb-5 p-0">
          <CardContent className="p-4">
            <div className="section-header mb-3">
              <h4 className="text-sm font-semibold">
                {isCurrentlyServed ? "You're Next!" : 'People Ahead of You'}
              </h4>
              <Badge variant={isCurrentlyServed ? "default" : "secondary"} className="text-[11px]">
                {isCurrentlyServed ? 'Now Serving' : `${peopleAhead.length} ahead`}
              </Badge>
            </div>

            {userIdx >= 0 && (
              <div className="queue-row highlight" style={{ margin: '0 -4px 8px', padding: '8px 4px' }}>
                <div className="queue-avatar">
                  <Star size={18} color="var(--accent-gold)" fill="var(--accent-gold)" />
                </div>
                <div className="queue-info">
                  <div className="queue-name" style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>
                    {activeNonCompleted[userIdx].name}
                  </div>
                  <div className="queue-service">{activeNonCompleted[userIdx].service}</div>
                </div>
                <Badge variant={isCurrentlyServed ? "default" : "secondary"}>
                  {isCurrentlyServed ? 'In Progress' : `#${state.queuePositionIndex || '\u2014'}`}
                </Badge>
              </div>
            )}

            {activeNonCompleted.filter(c => c.id !== state.queuePosition).map((client) => (
              <div className="queue-row" key={client.id}>
                <div className="queue-avatar">
                  <User size={18} color="var(--text-secondary)" />
                </div>
                <div className="queue-info">
                  <div className="queue-name">{client.name}</div>
                  <div className="queue-service">{client.service}</div>
                </div>
                <Badge variant={client.status === 'In Progress' ? "default" : "secondary"}
                  className={client.status === 'In Progress' ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20' : ''}>
                  {client.status === 'In Progress' ? (
                    <span className="flex items-center gap-1">
                      <span className="pulse-dot" style={{ width: 5, height: 5 }} />
                      In Progress
                    </span>
                  ) : 'Waiting'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="stats-row mb-5">
          <div className="stat-box">
            <p className="stat-label">Est. Start</p>
            <p className="text-base font-bold mt-1">{state.selectedTimeSlot}</p>
          </div>
          <div className="stat-box">
            <p className="stat-label">Est. Finish</p>
            <p className="text-base font-bold mt-1">
              {addMinutesToTime(state.selectedTimeSlot, state.selectedService.duration)}
            </p>
          </div>
        </div>

        <div className="card-dark text-center" style={{ padding: '28px 20px' }}>
          <p className="text-[11px] uppercase tracking-widest mb-3" style={{ color: '#A1A1AA' }}>
            {isCurrentlyServed ? 'Session in Progress' : 'Estimated Wait Time'}
          </p>
          <p className="text-[42px] font-extrabold tabular-nums tracking-wider"
            style={{
              color: isCurrentlyServed ? 'var(--green-active)' : 'var(--accent-gold)',
              textShadow: isCurrentlyServed
                ? '0 0 30px rgba(34,197,94,0.2)'
                : '0 0 30px rgba(212,160,74,0.2)'
            }}>
            {formatCountdown(state.countdownSeconds)}
          </p>
          <p className="text-[11px] mt-2" style={{ color: '#A1A1AA' }}>
            hrs : min : sec
          </p>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </section>
  );
}
