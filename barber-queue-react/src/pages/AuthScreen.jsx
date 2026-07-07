import { useNavigate } from 'react-router-dom';
import { Phone, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AuthScreen() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/client/dashboard');
  };

  return (
    <section className="view-screen active">
      <div className="scroll-area" style={{ paddingTop: 80 }}>
        <div className="text-center mb-8">
          <Scissors size={40} color="var(--accent-gold)" className="mb-4 mx-auto" />
          <h2 className="text-2xl font-extrabold">Welcome Back</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Sign in to continue
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className="pl-11" placeholder="Enter phone number" required />
            </div>
          </div>

          <Button type="submit" className="w-full mt-2 gap-2">
            <span>Continue</span>
          </Button>
        </form>

        <p className="text-center mt-5 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <span className="link-amber" onClick={() => navigate('/')}>
            Back
          </span>
        </p>
      </div>
    </section>
  );
}
