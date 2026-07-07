import { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext(null);

const POPULAR_SERVICES = [
  { id: 1, name: 'Taper Fade', price: 5, duration: 20, image: 'https://images.unsplash.com/photo-1599351431408-433ef72fe40b?w=150&h=150&fit=crop' },
  { id: 2, name: 'Classic Fade', price: 5, duration: 20, image: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=150&h=150&fit=crop' },
  { id: 3, name: 'Brush Cut', price: 4, duration: 15, image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=150&h=150&fit=crop' },
  { id: 4, name: 'Chiskop', price: 3, duration: 10, image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=150&h=150&fit=crop' }
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM'
];

const QUEUE_DATA = [
  { id: 1001, name: 'Tafadzwa M.', service: 'Taper Fade', duration: 20, status: 'In Progress' },
  { id: 1002, name: 'Nyaradzo K.', service: 'Classic Fade', duration: 20, status: 'Waiting' },
  { id: 1003, name: 'Kudzai T.', service: 'Brush Cut', duration: 15, status: 'Waiting' }
];

const COMPLETED_QUEUE = [
  { id: 9001, name: 'Tanaka C.', service: 'Taper Fade', status: 'Completed' },
  { id: 9002, name: 'Anesu S.', service: 'Classic Fade', status: 'Completed' }
];

function calculateWaitSeconds(liveQueue, queuePosition, activeBarberSecondsLeft) {
  const userIdx = liveQueue.findIndex(c => c.id === queuePosition);
  if (userIdx < 0) return 0;
  let total = 0;
  for (let i = 0; i < userIdx; i++) {
    const c = liveQueue[i];
    if (c.status === 'In Progress') {
      total += Math.max(0, activeBarberSecondsLeft);
    } else if (c.status === 'Waiting') {
      total += (c.duration || 20) * 60;
    }
  }
  return total;
}

function calculatePositionIndex(liveQueue, queuePosition) {
  const active = liveQueue.filter(c => c.status !== 'Completed');
  const idx = active.findIndex(c => c.id === queuePosition);
  return idx >= 0 ? idx + 1 : null;
}

const initialState = {
  // Auth
  isLoggedIn: false,
  userName: 'Pride Banda',
  userEmail: 'pride@example.com',
  userPhone: '+263 712 345 678',
  userAvatar: null,
  joinDate: 'January 2026',

  // Booking
  selectedService: POPULAR_SERVICES[0],
  selectedDate: 'Today, Jul 7',
  selectedTimeSlot: '10:00 AM',
  queuePosition: null,
  queuePositionIndex: null,
  isBooked: false,

  // Booking history
  bookingHistory: [],

  // Live queue
  liveQueue: QUEUE_DATA,
  completedQueue: COMPLETED_QUEUE,
  activeTab: 'in-queue',

  // Timer
  countdownSeconds: 0,

  // Barber
  barberName: 'Taf Madzima',
  barberBadge: 'BARBER-01',
  isChairActive: true,
  shopQueue: [
    { name: 'Rumbidzai C.', service: 'Classic Fade', duration: 20 },
    { name: 'Simba N.', service: 'Brush Cut', duration: 15 },
    { name: 'Pride Banda', service: 'Taper Fade', duration: 20 }
  ],
  activeClientName: 'Tafadzwa M.',
  activeClientService: 'Taper Fade ($5)',
  isServing: true,
  activeBarberSecondsLeft: 625,

  // Barber dashboard metrics
  todayBookings: 12,
  waitingQueue: 6,
  todayEarnings: 85,
  upcomingCount: 4,
  inProgressCount: 1,
  completedCount: 7
};

function reducer(state, action) {
  switch (action.type) {
    case 'SIGNUP':
      return {
        ...state,
        isLoggedIn: true,
        userName: action.name,
        userEmail: action.email,
        userPhone: action.phone,
        joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      };
    case 'LOGIN':
      return { ...state, isLoggedIn: true, userName: action.name };
    case 'LOGOUT':
      return { ...state, isLoggedIn: false };
    case 'UPDATE_PROFILE':
      return { ...state, userName: action.name, userEmail: action.email, userPhone: action.phone, userAvatar: action.avatar };
    case 'SELECT_SERVICE':
      return { ...state, selectedService: action.service };
    case 'SELECT_DATE':
      return { ...state, selectedDate: action.date };
    case 'SELECT_TIME_SLOT':
      return { ...state, selectedTimeSlot: action.slot };
    case 'CONFIRM_BOOKING': {
      const newId = Date.now();
      const newEntry = {
        id: newId,
        name: `${state.userName} (You)`,
        service: state.selectedService.name,
        duration: state.selectedService.duration,
        status: 'Waiting'
      };
      const updatedQueue = [...state.liveQueue, newEntry];
      const pos = calculatePositionIndex(updatedQueue, newId);
      const wait = calculateWaitSeconds(updatedQueue, newId, state.activeBarberSecondsLeft);
      return {
        ...state,
        isBooked: true,
        queuePosition: newId,
        queuePositionIndex: pos,
        liveQueue: updatedQueue,
        countdownSeconds: wait,
        bookingHistory: [
          {
            id: `BK-${String(state.bookingHistory.length + 1).padStart(3, '0')}`,
            service: state.selectedService.name,
            date: state.selectedDate,
            time: state.selectedTimeSlot,
            price: state.selectedService.price,
            status: 'Upcoming',
            createdAt: Date.now()
          },
          ...state.bookingHistory
        ]
      };
    }
    case 'CANCEL_BOOKING': {
      const filtered = state.liveQueue.filter(c => c.id !== state.queuePosition);
      return {
        ...state,
        isBooked: false,
        queuePosition: null,
        queuePositionIndex: null,
        countdownSeconds: 0,
        liveQueue: filtered,
        bookingHistory: state.bookingHistory.map(b =>
          b.status === 'Upcoming' && (b.createdAt === state.bookingHistory.find(h => h.status === 'Upcoming')?.createdAt)
            ? { ...b, status: 'Cancelled' }
            : b
        )
      };
    }
    case 'TICK_COUNTDOWN':
      return { ...state, countdownSeconds: Math.max(0, state.countdownSeconds - 1) };
    case 'RESET_COUNTDOWN':
      return { ...state, countdownSeconds: action.seconds };
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.tab };
    case 'TICK_BARBER':
      return { ...state, activeBarberSecondsLeft: Math.max(0, state.activeBarberSecondsLeft - 1) };
    case 'SET_BARBER_TIMER':
      return { ...state, activeBarberSecondsLeft: action.seconds };
    case 'SERVE_CLIENT': {
      const servedName = action.name;
      const updatedLive = state.liveQueue.map(c =>
        c.name.includes(servedName) || c.name === servedName
          ? { ...c, status: 'In Progress' }
          : c
      );
      const wait = state.queuePosition
        ? calculateWaitSeconds(updatedLive, state.queuePosition, action.duration * 60)
        : state.countdownSeconds;
      return {
        ...state,
        activeClientName: action.name,
        activeClientService: action.service,
        activeBarberSecondsLeft: action.duration * 60,
        isServing: true,
        liveQueue: updatedLive,
        countdownSeconds: wait
      };
    }
    case 'COMPLETE_SESSION': {
      const progressIdx = state.liveQueue.findIndex(c => c.status === 'In Progress');
      let newLiveQueue = [...state.liveQueue];
      let newCompletedQueue = [...state.completedQueue];
      let newQueuePositionIndex = state.queuePositionIndex;
      let newCountdown = state.countdownSeconds;

      if (progressIdx >= 0) {
        const completed = { ...newLiveQueue[progressIdx], status: 'Completed' };
        newLiveQueue[progressIdx] = completed;
        newCompletedQueue = [
          { id: completed.id, name: completed.name.replace(' (You)', '').replace(/\(You\)/, '').trim(), service: completed.service, status: 'Completed' },
          ...newCompletedQueue
        ];
        const nextIdx = newLiveQueue.findIndex(c => c.status === 'Waiting');
        if (nextIdx >= 0) {
          newLiveQueue[nextIdx] = { ...newLiveQueue[nextIdx], status: 'In Progress' };
        }
        if (state.queuePosition !== null) {
          newQueuePositionIndex = calculatePositionIndex(newLiveQueue, state.queuePosition);
          newCountdown = calculateWaitSeconds(newLiveQueue, state.queuePosition, nextIdx >= 0 ? newLiveQueue[nextIdx].duration * 60 : 0);
        }
      }

      return {
        ...state,
        activeClientName: 'None (Chair Empty)',
        activeClientService: 'Waiting for next selection line',
        activeBarberSecondsLeft: 0,
        isServing: false,
        liveQueue: newLiveQueue,
        completedQueue: newCompletedQueue,
        queuePositionIndex: newQueuePositionIndex,
        countdownSeconds: newCountdown
      };
    }
    case 'ADD_TO_QUEUE': {
      const shopEntry = { name: action.client.name, service: action.client.service, duration: action.client.duration };
      const liveEntry = {
        id: Date.now() + Math.random(),
        name: action.client.name,
        service: action.client.service,
        duration: action.client.duration,
        status: 'Waiting'
      };
      const newLive = [...state.liveQueue, liveEntry];
      const wait = state.queuePosition
        ? calculateWaitSeconds(newLive, state.queuePosition, state.activeBarberSecondsLeft)
        : state.countdownSeconds;
      const pos = state.queuePosition
        ? calculatePositionIndex(newLive, state.queuePosition)
        : state.queuePositionIndex;
      return {
        ...state,
        shopQueue: [...state.shopQueue, shopEntry],
        liveQueue: newLive,
        queuePositionIndex: pos,
        countdownSeconds: wait
      };
    }
    case 'REMOVE_FROM_QUEUE': {
      const removedClient = state.shopQueue[action.index];
      const filteredLive = state.liveQueue.filter(c => c.name !== removedClient.name);
      const wait = state.queuePosition
        ? calculateWaitSeconds(filteredLive, state.queuePosition, state.activeBarberSecondsLeft)
        : state.countdownSeconds;
      const pos = state.queuePosition
        ? calculatePositionIndex(filteredLive, state.queuePosition)
        : state.queuePositionIndex;
      return {
        ...state,
        shopQueue: state.shopQueue.filter((_, i) => i !== action.index),
        liveQueue: filteredLive,
        queuePositionIndex: pos,
        countdownSeconds: wait
      };
    }
    case 'TOGGLE_CHAIR':
      return { ...state, isChairActive: !state.isChairActive };
    case 'DELAY_SESSION':
      return {
        ...state,
        activeBarberSecondsLeft: state.activeBarberSecondsLeft + 600,
        countdownSeconds: state.countdownSeconds + 600
      };
    case 'MARK_COMPLETED_HISTORY': {
      const updatedHistory = state.bookingHistory.map((b, i) =>
        i === action.index ? { ...b, status: 'Completed' } : b
      );
      return { ...state, bookingHistory: updatedHistory };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const signup = useCallback((name, email, phone) => dispatch({ type: 'SIGNUP', name, email, phone }), []);
  const login = useCallback((name) => dispatch({ type: 'LOGIN', name }), []);
  const logout = useCallback(() => dispatch({ type: 'LOGOUT' }), []);
  const updateProfile = useCallback((name, email, phone, avatar) => dispatch({ type: 'UPDATE_PROFILE', name, email, phone, avatar }), []);
  const selectService = useCallback((service) => dispatch({ type: 'SELECT_SERVICE', service }), []);
  const selectDate = useCallback((date) => dispatch({ type: 'SELECT_DATE', date }), []);
  const selectTimeSlot = useCallback((slot) => dispatch({ type: 'SELECT_TIME_SLOT', slot }), []);
  const confirmBooking = useCallback(() => dispatch({ type: 'CONFIRM_BOOKING' }), []);
  const cancelBooking = useCallback(() => dispatch({ type: 'CANCEL_BOOKING' }), []);
  const setActiveTab = useCallback((tab) => dispatch({ type: 'SET_ACTIVE_TAB', tab }), []);

  const serveNextClient = useCallback((index) => {
    const client = state.shopQueue[index];
    dispatch({ type: 'SERVE_CLIENT', name: client.name, service: `${client.service} ($${Math.ceil(client.duration / 5)})`, duration: client.duration });
    dispatch({ type: 'REMOVE_FROM_QUEUE', index });
  }, [state.shopQueue]);

  const completeSession = useCallback(() => {
    const progressIdx = state.liveQueue.findIndex(c => c.status === 'In Progress');
    dispatch({ type: 'COMPLETE_SESSION' });
    if (progressIdx >= 0) {
      const historyIdx = state.bookingHistory.findIndex(b => b.status === 'Upcoming');
      if (historyIdx >= 0) {
        dispatch({ type: 'MARK_COMPLETED_HISTORY', index: historyIdx });
      }
    }
  }, [state.liveQueue, state.bookingHistory]);

  const addToQueue = useCallback((name, service, duration) => dispatch({ type: 'ADD_TO_QUEUE', client: { name, service, duration } }), []);
  const removeFromQueue = useCallback((index) => dispatch({ type: 'REMOVE_FROM_QUEUE', index }), []);
  const toggleChair = useCallback(() => dispatch({ type: 'TOGGLE_CHAIR' }), []);
  const delaySession = useCallback(() => dispatch({ type: 'DELAY_SESSION' }), []);

  const value = {
    state, dispatch,
    signup, login, logout, updateProfile,
    selectService, selectDate, selectTimeSlot,
    confirmBooking, cancelBooking, setActiveTab,
    serveNextClient, completeSession, addToQueue,
    removeFromQueue, toggleChair, delaySession,
    POPULAR_SERVICES, TIME_SLOTS
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
