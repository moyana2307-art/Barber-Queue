import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, Phone, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SignUpScreen() {
  const navigate = useNavigate();
  const { signup } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (!form.password) newErrors.password = 'Password is required';
    if (form.password !== form.confirm) newErrors.confirm = 'Passwords do not match';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    signup(form.name, form.email, form.phone);
    navigate('/client/dashboard');
  };

  const inputClass = (field) => `pl-11 ${errors[field] ? 'border-[#EF4444] ring-1 ring-[#EF4444]/30' : ''}`;

  return (
    <section className="view-screen active">
      <div className="scroll-area" style={{ paddingTop: 48 }}>
        <div className="mb-8">
          <span
            className="inline-flex items-center gap-1 text-sm font-medium cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </span>
          <h2 className="text-[26px] font-extrabold mt-3 mb-1">Create Account</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Join the premium barber experience
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className={inputClass('name')} placeholder="Pride Banda" value={form.name} onChange={handleChange('name')} />
            </div>
            {errors.name && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.name}</p>}
          </div>

          <div className="input-group">
            <label className="input-label">Phone Number</label>
            <div className="relative">
              <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className={inputClass('phone')} placeholder="+263 7XX XXX XXX" value={form.phone} onChange={handleChange('phone')} />
            </div>
            {errors.phone && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.phone}</p>}
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className={inputClass('email')} placeholder="pride@example.com" type="email" value={form.email} onChange={handleChange('email')} />
            </div>
            {errors.email && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.email}</p>}
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className={inputClass('password')} placeholder="Password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange('password')} />
              <span onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer flex" style={{ color: 'var(--text-gray)' }}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
            {errors.password && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.password}</p>}
          </div>

          <div className="input-group" style={{ marginBottom: 28 }}>
            <label className="input-label">Confirm Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
              <Input className={inputClass('confirm')} placeholder="Confirm password" type={showConfirm ? 'text' : 'password'} value={form.confirm} onChange={handleChange('confirm')} />
              <span onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer flex" style={{ color: 'var(--text-gray)' }}>
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
            {errors.confirm && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.confirm}</p>}
          </div>

          <Button type="submit" className="w-full">Create Account</Button>
        </form>

        <p className="text-center mt-5 text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <span className="link-amber" onClick={() => navigate('/login')}>Sign In</span>
        </p>
      </div>
    </section>
  );
}
