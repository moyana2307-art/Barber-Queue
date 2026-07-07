import { useNavigate } from 'react-router-dom';
import { Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <section className="view-screen active">
      <div className="splash-bg">
        <div className="splash-brand">
          <span className="brand-icon">
            <Scissors size={52} color="var(--accent-gold)" />
          </span>
          <h1 className="brand-name">Kings Fade Studio</h1>
          <span className="brand-sub">Premier Barbershop</span>
          <span className="brand-tagline">Where every cut is a masterpiece</span>
        </div>

        <div className="splash-buttons">
          <Button className="w-full gap-2 h-12 text-base" onClick={() => navigate('/signup')}>
            <Scissors size={18} />
            Continue as Client
          </Button>

          <div style={{ height: 12 }} />

          <Button variant="secondary" className="w-full gap-2 h-12 text-base" onClick={() => navigate('/barber/signin')}>
            <Scissors size={18} />
            Barber Console
          </Button>

          <p className="text-center mt-5 text-[13px]" style={{ color: 'var(--text-muted)' }}>
            Already a client?{' '}
            <span className="link-amber" onClick={() => navigate('/login')}>
              <span className="inline-flex items-center gap-1">
                <span>Sign In</span>
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
