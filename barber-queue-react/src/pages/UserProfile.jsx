import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  User, Mail, Phone, Edit3, Scissors, ArrowLeft, Home, BookOpen, Users,
  LogOut, Check, X, Clock, Award, DollarSign, Ticket, Star, Smile, Zap, Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const AVATAR_ICONS = [
  { icon: Scissors, color: 'var(--accent-gold)' },
  { icon: User, color: 'var(--text-primary)' },
  { icon: Smile, color: '#E91E63' },
  { icon: User, color: '#2196F3' },
  { icon: Zap, color: '#FF9800' },
  { icon: Star, color: '#FFC107' },
  { icon: Crown, color: '#FF5722' },
  { icon: Award, color: '#4CAF50' }
];

export default function UserProfile() {
  const navigate = useNavigate();
  const { state, updateProfile, logout, cancelBooking } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(state.userName);
  const [email, setEmail] = useState(state.userEmail);
  const [phone, setPhone] = useState(state.userPhone);
  const [avatarIdx, setAvatarIdx] = useState(0);

  const handleSave = () => {
    updateProfile(name, email, phone, AVATAR_ICONS[avatarIdx].icon.name);
    setEditing(false);
  };

  const totalVisits = state.bookingHistory.length;
  const completedVisits = state.bookingHistory.filter(b => b.status === 'Completed').length;
  const upcomingCount = state.bookingHistory.filter(b => b.status === 'Upcoming').length;
  const totalSpent = state.bookingHistory
    .filter(b => b.status === 'Completed')
    .reduce((sum, b) => sum + (b.price || 0), 0);

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/client/dashboard')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">My Profile</h3>
        <span
          className="flex items-center gap-1 text-sm font-semibold cursor-pointer"
          style={{ color: 'var(--accent-gold)' }}
          onClick={() => editing ? handleSave() : setEditing(true)}
        >
          {editing ? (
            <><Check size={16} /><span>Save</span></>
          ) : (
            <><Edit3 size={16} /><span>Edit</span></>
          )}
        </span>
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <div className="text-center mb-6 pt-2">
          <div className="relative inline-block">
            <div className="w-[100px] h-[100px] rounded-full flex items-center justify-center mb-3"
              style={{
                background: 'linear-gradient(135deg, var(--bg-dark), var(--bg-dark-alt))',
                border: '3px solid var(--accent-gold)',
                boxShadow: '0 0 0 5px var(--accent-glow)',
                cursor: editing ? 'pointer' : 'default'
              }}
              onClick={() => {
                if (!editing) return;
                setAvatarIdx((avatarIdx + 1) % AVATAR_ICONS.length);
              }}
            >
              {(() => {
                const AvatarIcon = AVATAR_ICONS[avatarIdx].icon;
                return <AvatarIcon size={44} color={AVATAR_ICONS[avatarIdx].color} />;
              })()}
            </div>
            {editing && (
              <div className="absolute -bottom-0.5 right-0 text-[11px] font-semibold whitespace-nowrap"
                style={{
                  color: 'var(--accent-gold)',
                  background: 'var(--surface-card)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-gold)'
                }}>
                Tap to change
              </div>
            )}
          </div>
          {editing ? (
            <div className="flex flex-col gap-3 mt-4 text-left">
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
                  <Input className="pl-11" value={name} onChange={e => setName(e.target.value)} />
                </div>
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
                  <Input className="pl-11" value={email} onChange={e => setEmail(e.target.value)} type="email" />
                </div>
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Phone</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
                  <Input className="pl-11" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-extrabold">{state.userName}</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{state.userEmail}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{state.userPhone}</p>
              <p className="text-[11px] mt-1" style={{ color: 'var(--text-gray)' }}>
                Member since {state.joinDate}
              </p>
            </div>
          )}
        </div>

        <div className="admin-metric-grid mb-5">
          <div className="admin-metric-card">
            <div className="metric-icon">
              <Ticket size={22} color="var(--accent-gold)" />
            </div>
            <div className="metric-value gradient-text">{totalVisits}</div>
            <div className="metric-label">Total Visits</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-icon">
              <Check size={22} color="var(--green-active)" />
            </div>
            <div className="metric-value" style={{ color: 'var(--green-active)' }}>{completedVisits}</div>
            <div className="metric-label">Completed</div>
          </div>
          <div className="admin-metric-card">
            <div className="metric-icon">
              <DollarSign size={22} color="var(--accent-gold)" />
            </div>
            <div className="metric-value" style={{ color: 'var(--accent-gold)' }}>${totalSpent}</div>
            <div className="metric-label">Total Spent</div>
          </div>
        </div>

        <div className="section-header">
          <h4 className="section-title">Quick Actions</h4>
        </div>

        <div className="nav-lane" onClick={() => navigate('/client/booking')}>
          <span className="flex items-center gap-3">
            <Scissors size={18} />
            <span className="lane-label">Book a Haircut</span>
          </span>
          <span className="lane-chevron">&rsaquo;</span>
        </div>

        {state.isBooked && (
          <div className="nav-lane" onClick={() => navigate('/client/my-booking')}>
            <span className="flex items-center gap-3">
              <Ticket size={18} />
              <span className="lane-label">My Current Booking</span>
            </span>
            <span className="lane-chevron">&rsaquo;</span>
          </div>
        )}

        <div className="nav-lane" onClick={() => navigate('/client/live-queue')}>
          <span className="flex items-center gap-3">
            <Users size={18} />
            <span className="lane-label">View Live Queue</span>
          </span>
          <span className="lane-chevron">&rsaquo;</span>
        </div>

        <div className="section-header" style={{ marginTop: 24 }}>
          <h4 className="section-title">Booking History</h4>
        </div>

        {state.bookingHistory.length === 0 ? (
          <div className="card-cream text-center p-6 mb-4">
            <Clock size={32} style={{ color: 'var(--text-gray)', opacity: 0.4, marginBottom: 8 }} />
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No bookings yet</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-gray)' }}>
              Book your first haircut to see history here
            </p>
          </div>
        ) : (
          <Card className="p-0 mb-4">
            <CardContent className="px-4">
              {state.bookingHistory.map((booking, i) => (
                <div key={booking.id} className="flex items-center gap-3 py-3"
                  style={{ borderBottom: i < state.bookingHistory.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: booking.status === 'Completed' ? 'var(--green-bg)' :
                        booking.status === 'Cancelled' ? 'var(--red-bg)' : 'var(--amber-bg)'
                    }}>
                    {booking.status === 'Completed' ? (
                      <Check size={18} color="var(--green-active)" strokeWidth={3} />
                    ) : booking.status === 'Cancelled' ? (
                      <X size={18} color="var(--red-destructive)" />
                    ) : (
                      <Clock size={18} color="var(--accent-gold)" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{booking.service}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {booking.date} &bull; {booking.time}
                    </p>
                  </div>
                  <Badge variant={
                    booking.status === 'Completed' ? "default" :
                      booking.status === 'Cancelled' ? "destructive" : "secondary"
                  } className="text-[9px] whitespace-nowrap">
                    {booking.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="mt-2 mb-10">
          <Button
            variant="destructive"
            className="w-full gap-2"
            onClick={() => {
              if (state.isBooked) {
                if (window.confirm('You have an active booking. Cancel it and sign out?')) {
                  cancelBooking();
                  logout();
                  navigate('/');
                }
              } else {
                logout();
                navigate('/');
              }
            }}
          >
            <LogOut size={18} />
            Sign Out
          </Button>
        </div>
      </div>

      <div className="bottom-navigation">
        <div className="nav-tab" onClick={() => navigate('/client/dashboard')}>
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
        <div className="nav-tab active">
          <User size={20} />
          <span>Profile</span>
        </div>
      </div>
    </section>
  );
}
