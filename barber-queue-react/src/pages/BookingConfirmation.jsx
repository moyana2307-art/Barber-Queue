import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Check, Scissors, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const { state } = useApp();

  return (
    <section className="view-screen active">
      <div className="scroll-area" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 60 }}>
        <div className="check-anim" style={{
          width: 88, height: 88, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-gold-dark) 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 24, boxShadow: '0 0 0 8px var(--accent-glow)'
        }}>
          <Check size={40} color="#fff" strokeWidth={3} />
        </div>

        <h2 className="text-[26px] font-extrabold mb-1.5 text-center">
          Booking Confirmed!
        </h2>
        <p className="text-sm text-center mb-8 max-w-[280px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Your spot is secured. We'll notify you when your turn approaches.
        </p>

        <div className="booking-summary w-full mb-7">
          <div className="detail-row" style={{ borderTop: 'none' }}>
            <span className="detail-label" style={{ color: '#A1A1AA' }}>Service</span>
            <span className="detail-value" style={{ color: '#fff' }}>{state.selectedService.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label" style={{ color: '#A1A1AA' }}>Date</span>
            <span className="detail-value" style={{ color: '#fff' }}>{state.selectedDate}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label" style={{ color: '#A1A1AA' }}>Time</span>
            <span className="detail-value" style={{ color: '#fff' }}>{state.selectedTimeSlot}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label" style={{ color: '#A1A1AA' }}>Duration</span>
            <span className="detail-value" style={{ color: '#fff' }}>{state.selectedService.duration} min</span>
          </div>
          <div style={{ height: 1, background: 'var(--border-dim)', margin: '4px 0' }} />
          <div className="detail-row">
            <span className="detail-label" style={{ color: '#A1A1AA' }}>Queue Position</span>
            <span className="text-[32px] font-extrabold" style={{ color: 'var(--accent-gold)' }}>
              #{state.queuePositionIndex || '\u2014'}
            </span>
          </div>
        </div>

        <Button className="w-full gap-2" onClick={() => navigate('/client/my-booking')}>
          <Clock size={18} />
          View My Booking
        </Button>

        <Button variant="outline" className="w-full mt-2.5 gap-2" onClick={() => navigate('/client/dashboard')}>
          <Scissors size={16} />
          Back to Home
        </Button>
      </div>
    </section>
  );
}
