import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Scissors, Clock, Users, Home, BookOpen, User, X, Check, Zap } from 'lucide-react';
import { addMinutesToTime } from '../utils/time';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function MyBookingDashboard() {
  const navigate = useNavigate();
  const { state, cancelBooking } = useApp();

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel your booking?')) {
      cancelBooking();
      navigate('/client/dashboard');
    }
  };

  const activeNonCompleted = state.liveQueue.filter(c => c.status !== 'Completed');
  const userIdx = activeNonCompleted.findIndex(c => c.id === state.queuePosition);
  const peopleAhead = activeNonCompleted.filter(c => (c.status === 'Waiting' || c.status === 'In Progress') && c.id !== state.queuePosition);
  const isCurrentlyServed = activeNonCompleted.some(c => c.id === state.queuePosition && c.status === 'In Progress');

  const timelineItems = [];
  const maxTimeline = 5;
  const startIdx = Math.max(0, userIdx - 1);

  for (let i = startIdx; i < activeNonCompleted.length && timelineItems.length < maxTimeline; i++) {
    const c = activeNonCompleted[i];
    const isUser = c.id === state.queuePosition;
    let dotState = 'future';
    if (c.status === 'In Progress') dotState = 'done';
    else if (isUser && c.status === 'Waiting') dotState = 'active';

    timelineItems.push({
      label: isUser ? 'You' : c.name,
      state: dotState,
      isUser
    });
  }

  return (
    <section className="view-screen active">
      <div className="booking-summary" style={{ borderRadius: 0, margin: 0, padding: '28px 20px 32px' }}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider mb-1.5" style={{ color: '#A1A1AA' }}>
              {isCurrentlyServed ? "You're Being Served!" : 'Your Queue Position'}
            </p>
            <span className="number-display" style={{ fontSize: 48 }}>
              {isCurrentlyServed ? <Zap size={48} color="var(--accent-gold)" /> : `#${state.queuePositionIndex || '\u2014'}`}
            </span>
          </div>
          <div className="w-[60px] h-[60px] rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-gold-dark) 100%)',
              boxShadow: '0 4px 16px rgba(212,160,74,0.3)'
            }}>
            <Scissors size={26} color="#fff" />
          </div>
        </div>
        <div className="flex gap-3 mt-3">
          <span style={{ color: '#A1A1AA', fontSize: 12 }}>Kings Fade Studio</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>&bull;</span>
          <span style={{ color: '#A1A1AA', fontSize: 12 }}>{state.selectedDate}</span>
        </div>
      </div>

      <div className="scroll-area" style={{ paddingTop: 24 }}>
        {userIdx >= 0 && (
          <>
            <div className="section-header">
              <h4 className="section-title">Queue Progress</h4>
            </div>
            <div className="timeline">
              {timelineItems.map((step, i) => (
                <div className="timeline-node" key={i}>
                  <div className={`timeline-dot ${step.state}`}>
                    {step.state === 'done' ? (
                      <Check size={16} color="#fff" strokeWidth={3} />
                    ) : step.state === 'active' ? (
                      <Clock size={16} color="#fff" />
                    ) : (
                      <span>{i + 1 + startIdx}</span>
                    )}
                  </div>
                  <div
                    className={`timeline-line ${step.state === 'done' || step.state === 'active' ? 'filled' : ''}`}
                    style={{ display: i === timelineItems.length - 1 ? 'none' : 'block' }}
                  />
                  <span className="timeline-label">
                    {step.isUser ? <strong>{step.label}</strong> : step.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-sm text-center mb-7" style={{ color: 'var(--text-secondary)' }}>
              {isCurrentlyServed ? (
                <Badge variant="default" className="text-[13px] px-4 py-1.5 bg-green-500/10 text-green-500">
                  <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                  {' '}Barber is serving you now
                </Badge>
              ) : (
                <>
                  <span className="pulse-dot" style={{ width: 6, height: 6, marginRight: 6 }} />
                  <strong style={{ color: 'var(--accent-gold)' }}>{peopleAhead.length}</strong> currently ahead of you
                </>
              )}
            </p>
          </>
        )}

        <Card className="mb-5 p-0">
          <CardContent className="p-4">
            <div className="detail-row" style={{ borderTop: 'none' }}>
              <span className="detail-label">Service</span>
              <span className="detail-value">{state.selectedService.name}</span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Time Slot</span>
              <span className="detail-value">{state.selectedTimeSlot}</span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Duration</span>
              <span className="detail-value">{state.selectedService.duration} min</span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Est. Start</span>
              <span className="detail-value">{state.selectedTimeSlot}</span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Est. End</span>
              <span className="detail-value">{addMinutesToTime(state.selectedTimeSlot, state.selectedService.duration)}</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2.5 mb-20">
          <Button variant="outline" className="gap-2" onClick={() => navigate('/client/queue-detail')}>
            <Clock size={16} />
            View Countdown
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => navigate('/client/live-queue')}>
            <Users size={16} />
            View Live Queue
          </Button>
          {!isCurrentlyServed && (
            <Button variant="destructive" className="gap-2" onClick={handleCancel}>
              <X size={16} />
              Cancel Booking
            </Button>
          )}
        </div>
      </div>

      <div className="bottom-navigation">
        <div className="nav-tab" onClick={() => navigate('/client/dashboard')}>
          <Home size={20} />
          <span>Home</span>
        </div>
        <div className="nav-tab active">
          <BookOpen size={20} />
          <span>My Booking</span>
        </div>
        <div className="nav-tab" onClick={() => navigate('/client/live-queue')}>
          <Users size={20} />
          <span>Queue</span>
        </div>
        <div className="nav-tab" onClick={() => navigate('/client/profile')}>
          <User size={20} />
          <span>Profile</span>
        </div>
      </div>
    </section>
  );
}
