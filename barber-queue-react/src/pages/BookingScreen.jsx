import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Clock, CalendarDays, ArrowLeft, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function BookingScreen() {
  const navigate = useNavigate();
  const { state, POPULAR_SERVICES, TIME_SLOTS, selectService, selectTimeSlot, confirmBooking } = useApp();
  const [selectedService, setSelectedService] = useState(POPULAR_SERVICES[0]);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const handleServiceSelect = (svc) => {
    setSelectedService(svc);
    selectService(svc);
  };

  const handleTimeSelect = (slot) => {
    setSelectedTime(slot);
    selectTimeSlot(slot);
  };

  const handleConfirm = () => {
    confirmBooking();
    navigate('/client/confirmation');
  };

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <span className="flex text-[22px] cursor-pointer leading-none" style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/client/dashboard')}>
          <ArrowLeft size={22} />
        </span>
        <h3 className="text-[17px] font-bold">Book Appointment</h3>
        <div style={{ width: 22 }} />
      </div>

      <div className="scroll-area" style={{ paddingTop: 4 }}>
        <div className="mb-6">
          <div className="section-header">
            <h4 className="section-title">Select Service</h4>
          </div>
          <Card className="p-0">
            <CardContent className="px-4">
              {POPULAR_SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className={`service-row ${selectedService.id === svc.id ? 'selected' : ''}`}
                  onClick={() => handleServiceSelect(svc)}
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
        </div>

        <div className="mb-6">
          <div className="section-header">
            <h4 className="section-title">Select Date</h4>
          </div>
          <Card className="p-0">
            <CardContent className="p-3.5 flex items-center justify-between cursor-pointer">
              <div>
                <span className="font-semibold text-sm">Today, Jul 7</span>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>Wednesday</p>
              </div>
              <CalendarDays size={22} style={{ color: 'var(--text-secondary)' }} />
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <div className="section-header">
            <h4 className="section-title">Select Time</h4>
          </div>
          <div className="time-grid">
            {TIME_SLOTS.map((slot) => (
              <div
                key={slot}
                className={`time-pill ${selectedTime === slot ? 'selected' : ''}`}
                onClick={() => handleTimeSelect(slot)}
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        <div className="card-cream mb-5 p-4">
          <div className="flex justify-between mb-2.5">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Service</span>
            <span className="text-sm font-bold">{selectedService.name}</span>
          </div>
          <div className="flex justify-between mb-2.5">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Duration</span>
            <span className="text-sm font-semibold">{selectedService.duration} min</span>
          </div>
          <div className="flex justify-between mb-2.5">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Time</span>
            <span className="text-sm font-semibold">{selectedTime}</span>
          </div>
          <Separator className="my-2.5" />
          <div className="flex justify-between items-center">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total</span>
            <span className="text-[22px] font-extrabold" style={{ color: 'var(--accent-gold)' }}>${selectedService.price}</span>
          </div>
        </div>

        <Button className="w-full mb-10 gap-2" onClick={handleConfirm}>
          <Scissors size={18} />
          Confirm Booking
        </Button>
      </div>
    </section>
  );
}
