import { useNavigate } from 'react-router-dom';
import { Scissors, Lock, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function BarberSignIn() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/barber/overview');
  };

  return (
    <section className="view-screen active">
      <div className="scroll-area" style={{ paddingTop: 80 }}>
        <div className="text-center mb-10">
          <div className="w-[72px] h-[72px] rounded-full mx-auto mb-5 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--bg-dark), var(--bg-dark-alt))',
              border: '2px solid var(--accent-gold)',
              boxShadow: '0 0 0 4px var(--accent-glow)'
            }}>
            <Scissors size={32} color="var(--accent-gold)" />
          </div>
          <h2 className="text-[26px] font-extrabold">Barber Console</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Verify your staff credentials
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Barber Badge ID</label>
            <div className="relative">
              <CreditCard size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className="pl-11" defaultValue="BARBER-01" placeholder="Enter badge ID" required />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className="pl-11" type="password" placeholder="Password" required />
            </div>
          </div>

          <Button type="submit" className="w-full mt-2 gap-2">
            Access Dashboard
          </Button>
        </form>

        <p className="text-center mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <span className="link-amber inline-flex items-center gap-1" onClick={() => navigate('/')}>
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </span>
        </p>
      </div>
    </section>
  );
}
