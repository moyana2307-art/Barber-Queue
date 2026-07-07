import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, User, Clock, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const SERVICES = [
  { name: 'Taper Fade', duration: 20, price: 5 },
  { name: 'Classic Fade', duration: 20, price: 5 },
  { name: 'Brush Cut', duration: 15, price: 4 },
  { name: 'Chiskop', duration: 10, price: 3 }
];

export default function WalkInAdd() {
  const navigate = useNavigate();
  const { addToQueue } = useApp();
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    if (!name.trim()) {
      setErrors({ name: 'Client name is required' });
      return;
    }
    addToQueue(name.trim(), service.name, service.duration);
    navigate('/barber/dashboard');
  };

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/barber/dashboard')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">Add Walk-In</h3>
        <div style={{ width: 22 }} />
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <div className="mb-7">
          <h2 className="text-2xl font-extrabold mb-1">New Client</h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Register a walk-in client to the queue
          </p>
        </div>

        <div className="input-group">
          <label className="input-label">Client Name</label>
          <div className="relative">
            <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-secondary)' }} />
            <Input className={`pl-11 ${errors.name ? 'border-[#EF4444] ring-1 ring-[#EF4444]/30' : ''}`}
              placeholder="Enter client name"
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors({}); }}
              autoFocus
            />
          </div>
          {errors.name && <p className="text-[11px] mt-1" style={{ color: 'var(--red-destructive)' }}>{errors.name}</p>}
        </div>

        <div className="input-group">
          <label className="input-label">Select Service</label>
          <div className="flex flex-col gap-2">
            {SERVICES.map((svc) => (
              <div
                key={svc.name}
                className={`service-card-compact ${service.name === svc.name ? 'selected' : ''}`}
                onClick={() => setService(svc)}
              >
                <div className="service-info">
                  <div className="service-name">{svc.name}</div>
                  <div className="service-meta">
                    <Clock size={12} className="inline align-middle mr-1" />
                    <span>{svc.duration} min</span>
                  </div>
                </div>
                <span className="price-tag" style={{ fontSize: 14, padding: '2px 10px' }}>${svc.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-cream p-4 mb-6">
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Once added, this client will be placed at the end of the queue
          </p>
        </div>

        <Button className="w-full gap-2" onClick={handleSubmit}>
          <Plus size={18} />
          Add to Queue
        </Button>

        <Button variant="outline" className="w-full mt-2.5 mb-10 gap-2" onClick={() => navigate('/barber/dashboard')}>
          <X size={16} />
          Cancel
        </Button>
      </div>
    </section>
  );
}
