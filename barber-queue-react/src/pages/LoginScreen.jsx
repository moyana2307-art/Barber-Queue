import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Phone, Lock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginScreen() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [phone, setPhone] = useState('+263 712 345 678');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login('Pride Banda');
    navigate('/client/dashboard');
  };

  return (
    <section className="view-screen active">
      <div className="scroll-area" style={{ paddingTop: 48 }}>
        <div className="mb-9">
          <span
            className="inline-flex items-center gap-1 text-sm font-medium cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </span>
          <h2 className="text-[26px] font-extrabold mt-3 mb-1">Welcome Back</h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Sign in to continue your barber experience
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className="pl-11" placeholder="+263 7XX XXX XXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>

          <div className="input-group" style={{ marginBottom: 4 }}>
            <label className="input-label">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className="pl-11" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>

          <p className="text-right mb-7">
            <span className="link-amber text-xs" onClick={() => alert('Password reset link sent to your phone')}>
              Forgot Password?
            </span>
          </p>

          <Button type="submit" className="w-full">Login</Button>
        </form>

        <div className="divider-text" style={{ margin: '24px 0' }}>
          <span>or continue with</span>
        </div>

        <Button variant="outline" className="w-full gap-2.5 h-12" onClick={() => { login('Pride Banda'); navigate('/client/dashboard'); }}>
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
            <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
            <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
          </svg>
          Continue with Google
        </Button>

        <p className="text-center mt-6 text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <span className="link-amber" onClick={() => navigate('/signup')}>Sign Up</span>
        </p>
      </div>
    </section>
  );
}
