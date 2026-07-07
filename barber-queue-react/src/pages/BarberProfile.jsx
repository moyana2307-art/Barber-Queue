import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Scissors, DollarSign, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function BarberProfile() {
  const navigate = useNavigate();
  const { state, logout, toggleChair } = useApp();

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/barber/dashboard')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">My Profile</h3>
        <div style={{ width: 22 }} />
      </div>

      <div className="scroll-area text-center" style={{ paddingTop: 20 }}>
        <div className="relative inline-block mb-4">
          <div className="w-[100px] h-[100px] rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--bg-dark), var(--bg-dark-alt))',
              border: '3px solid var(--accent-gold)'
            }}>
            <Scissors size={42} color="var(--accent-gold)" />
          </div>
          <div className="w-[22px] h-[22px] rounded-full absolute bottom-1 right-1"
            style={{
              background: state.isChairActive ? 'var(--green-active)' : 'var(--text-gray)',
              border: '3px solid var(--bg-main)'
            }} />
        </div>

        <h3 className="text-xl font-bold">{state.barberName}</h3>
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          Chair Senior Expert &bull; {state.barberBadge}
        </p>

        <Card className="text-left mb-4">
          <CardContent className="p-4">
            <div className="detail-row" style={{ borderTop: 'none' }}>
              <span className="detail-label">Badge ID</span>
              <span className="detail-value text-sm">{state.barberBadge}</span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Status</span>
              <span className="flex items-center gap-1.5 font-semibold text-sm"
                style={{ color: state.isChairActive ? 'var(--green-active)' : 'var(--text-secondary)' }}>
                <span className={`status-dot ${state.isChairActive ? 'green' : ''}`}
                  style={state.isChairActive ? {} : { background: 'var(--text-gray)' }} />
                {state.isChairActive ? 'Active' : 'Offline'}
              </span>
            </div>
            <Separator />
            <div className="detail-row">
              <span className="detail-label">Today's Earnings</span>
              <span className="detail-value flex items-center gap-1" style={{ color: 'var(--accent-gold)' }}>
                <DollarSign size={16} />
                <span>{state.todayEarnings}</span>
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <h4 className="text-sm font-semibold">Chair Status</h4>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {state.isChairActive ? 'Accepting new clients' : 'Chair is closed'}
              </p>
            </div>
            <Switch checked={state.isChairActive} onCheckedChange={toggleChair} />
          </CardContent>
        </Card>

        <Button variant="destructive" className="w-full gap-2" onClick={() => { logout(); navigate('/barber/signin'); }}>
          <LogOut size={18} />
          Lock Console
        </Button>

        <div style={{ height: 24 }} />
      </div>
    </section>
  );
}
