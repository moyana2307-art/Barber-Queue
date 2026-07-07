import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Scissors, Star, Clock, Users, Home, BookOpen, User } from 'lucide-react';
import { formatMinutes } from '../utils/time';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const { state, POPULAR_SERVICES } = useApp();

  const activeCount = state.liveQueue.filter(c => c.status !== 'Completed').length;

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <div>
          <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            Good afternoon,
          </p>
          <h2 className="text-[22px] font-extrabold">Hi, {state.userName.split(' ')[0]}</h2>
        </div>
        <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, var(--bg-dark), var(--bg-dark-alt))',
            border: '2px solid var(--accent-gold)'
          }}
          onClick={() => navigate('/client/profile')}>
          <User size={20} color="var(--accent-gold)" />
        </div>
      </div>

      <div className="scroll-area" style={{ paddingTop: 0 }}>
        <div className="card-dark mb-5" style={{ padding: '24px 20px' }}>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                Kings Fade Studio
              </h3>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--accent-gold)' }}>
                  <Star size={14} fill="var(--accent-gold)" /> 4.9
                </span>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>&bull;</span>
                <Badge variant="default" className="text-[10px] bg-green-500/10 text-green-500">
                  <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                  Open Now
                </Badge>
              </div>
            </div>
            <Scissors size={32} color="var(--accent-gold)" style={{ opacity: 0.6 }} />
          </div>

          <div className="stats-row mt-5 mb-0">
            <div className="stat-box" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-dim)',
              backdropFilter: 'blur(4px)'
            }}>
              <p className="stat-label" style={{ color: '#A1A1AA' }}>In Queue</p>
              <p className="stat-value" style={{ color: '#fff', fontSize: 30 }}>{activeCount}</p>
            </div>
            <div className="stat-box" style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-dim)',
              backdropFilter: 'blur(4px)'
            }}>
              <p className="stat-label" style={{ color: '#A1A1AA' }}>Est. Wait</p>
              <p className="stat-value" style={{ color: 'var(--accent-gold)', fontSize: 22 }}>
                {state.isBooked
                  ? formatMinutes(Math.ceil(state.countdownSeconds / 60))
                  : '\u2014'
                }
              </p>
            </div>
          </div>
        </div>

        <Button className="w-full mb-6 gap-2" onClick={() => navigate('/client/booking')}>
          <Scissors size={18} />
          Book a Haircut
        </Button>

        {state.isBooked && (
          <Card className="mb-5 cursor-pointer" style={{ borderLeft: '3px solid var(--accent-gold)' }}
            onClick={() => navigate('/client/my-booking')}>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[11px] uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-secondary)' }}>
                    Your Appointment
                  </p>
                  <h4 className="text-sm font-bold">{state.selectedService.name}</h4>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {state.selectedDate} &bull; {state.selectedTimeSlot}
                  </p>
                </div>
                <div className="text-right">
                  <span className="number-display text-[28px]">
                    #{state.queuePositionIndex || '\u2014'}
                  </span>
                  <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                    Position
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="section-header">
          <div>
            <h4 className="section-title">Popular Services</h4>
            <p className="section-subtitle">Most requested cuts this week</p>
          </div>
          <span className="section-action" onClick={() => navigate('/client/booking')}>
            See All &rarr;
          </span>
        </div>

        <Card className="mb-6 p-0">
          <CardContent className="px-4">
            {POPULAR_SERVICES.map((svc) => (
              <div
                className="service-row"
                key={svc.id}
                onClick={() => navigate('/client/booking')}
              >
                <img className="service-img" src={svc.image} alt={svc.name} />
                <div className="service-info">
                  <div className="service-name">{svc.name}</div>
                  <div className="service-meta">
                    <Clock size={12} className="inline align-middle mr-1" />
                    <span>{svc.duration} min</span>
                  </div>
                </div>
                <span className="price-tag">${svc.price}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div style={{ height: 80 }} />
      </div>

      <div className="bottom-navigation">
        <div className="nav-tab active">
          <Home size={20} />
          <span>Home</span>
        </div>
        <div className="nav-tab" onClick={() => navigate('/client/my-booking')}>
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
