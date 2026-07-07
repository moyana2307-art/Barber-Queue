import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, User, Star, Check, Home, BookOpen, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export default function LiveQueueBoard() {
  const navigate = useNavigate();
  const { state, setActiveTab } = useApp();
  const activeTab = state.activeTab || 'in-queue';

  const activeNonCompleted = state.liveQueue.filter(c => c.status !== 'Completed');
  const isUserInQueue = activeNonCompleted.some(c => c.id === state.queuePosition);

  return (
    <section className="view-screen active">
      <div className="nav-header">
        <h3 className="text-[18px] font-bold">Live Queue</h3>
        <span
          className="text-[18px] cursor-pointer font-semibold"
          style={{ color: 'var(--accent-gold)' }}
          onClick={() => navigate(state.isBooked ? '/client/my-booking' : '/client/dashboard')}
        >
          <X size={18} />
        </span>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="mx-5 w-auto">
          <TabsTrigger value="in-queue" className="flex-1">
            In Queue ({activeNonCompleted.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex-1">
            Completed ({state.completedQueue.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="in-queue" className="flex-1 m-0 px-5 overflow-y-auto scroll-area">
          {activeNonCompleted.length > 0 ? (
            <Card className="p-0 overflow-hidden">
              <CardContent className="p-4">
                {activeNonCompleted.map((client) => {
                  const isYou = client.id === state.queuePosition;
                  return (
                    <div className={`queue-row ${isYou ? 'highlight' : ''}`} key={client.id}>
                      <div className="queue-avatar">
                        {isYou ? (
                          <Star size={18} color="var(--accent-gold)" fill="var(--accent-gold)" />
                        ) : (
                          <User size={18} color="var(--text-secondary)" />
                        )}
                      </div>
                      <div className="queue-info">
                        <div className="queue-name" style={{ color: isYou ? 'var(--accent-gold)' : 'inherit' }}>
                          {client.name}
                        </div>
                        <div className="queue-service">{client.service} &bull; {client.duration} min</div>
                      </div>
                      {client.status === 'In Progress' ? (
                        <Badge variant="default" className="text-[10px] whitespace-nowrap bg-green-500/10 text-green-500">
                          <span className="flex items-center gap-1">
                            <span className="pulse-dot" style={{ width: 5, height: 5 }} />
                            In Progress
                          </span>
                        </Badge>
                      ) : isYou ? (
                        <Badge variant="default" className="font-bold text-[10px]">You</Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px]">Waiting</Badge>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <Users size={48} color="var(--text-gray)" />
              </div>
              <h4 className="empty-title">All Caught Up</h4>
              <p className="empty-desc">No clients currently waiting. Book a haircut to get started!</p>
            </div>
          )}
          <div style={{ height: 24 }} />
        </TabsContent>

        <TabsContent value="completed" className="flex-1 m-0 px-5 overflow-y-auto scroll-area">
          {state.completedQueue.length > 0 ? (
            <Card className="p-0 overflow-hidden">
              <CardContent className="p-4">
                {state.completedQueue.map((client) => (
                  <div className="queue-row" key={client.id}>
                    <div className="queue-avatar">
                      <Check size={18} color="var(--green-active)" strokeWidth={3} />
                    </div>
                    <div className="queue-info">
                      <div className="queue-name">{client.name}</div>
                      <div className="queue-service">{client.service}</div>
                    </div>
                    <Badge variant="default" className="bg-green-500/10 text-green-500">Completed</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <Users size={48} color="var(--text-gray)" />
              </div>
              <h4 className="empty-title">No History</h4>
              <p className="empty-desc">Completed appointments will appear here</p>
            </div>
          )}
          <div style={{ height: 24 }} />
        </TabsContent>
      </Tabs>

      <div className="bottom-navigation">
        <div className="nav-tab" onClick={() => navigate('/client/dashboard')}>
          <Home size={20} />
          <span>Home</span>
        </div>
        <div className="nav-tab" onClick={() => navigate('/client/my-booking')}>
          <BookOpen size={20} />
          <span>My Booking</span>
        </div>
        <div className="nav-tab active">
          <Users size={20} />
          <span>Queue</span>
        </div>
        <div className="nav-tab" onClick={() => navigate('/client/profile')}>
          <User size={20} />
          <span>Profile</span>
        </div>
      </div>
    </section>
  );
}
