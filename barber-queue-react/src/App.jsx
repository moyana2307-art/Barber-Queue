import { Routes, Route, Navigate } from 'react-router-dom'
import SplashScreen from './pages/SplashScreen'
import SignUpScreen from './pages/SignUpScreen'
import LoginScreen from './pages/LoginScreen'
import ClientDashboard from './pages/ClientDashboard'
import BookingScreen from './pages/BookingScreen'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookingDashboard from './pages/MyBookingDashboard'
import QueueCountdown from './pages/QueueCountdown'
import LiveQueueBoard from './pages/LiveQueueBoard'
import UserProfile from './pages/UserProfile'
import BarberSignIn from './pages/BarberSignIn'
import BarberOverview from './pages/BarberOverview'
import BarberDashboard from './pages/BarberDashboard'
import BarberTimer from './pages/BarberTimer'
import WalkInAdd from './pages/WalkInAdd'
import BarberProfile from './pages/BarberProfile'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/signup" element={<SignUpScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/client/booking" element={<BookingScreen />} />
        <Route path="/client/confirmation" element={<BookingConfirmation />} />
        <Route path="/client/my-booking" element={<MyBookingDashboard />} />
        <Route path="/client/queue-detail" element={<QueueCountdown />} />
        <Route path="/client/live-queue" element={<LiveQueueBoard />} />
        <Route path="/client/profile" element={<UserProfile />} />
        <Route path="/barber/signin" element={<BarberSignIn />} />
        <Route path="/barber/overview" element={<BarberOverview />} />
        <Route path="/barber/dashboard" element={<BarberDashboard />} />
        <Route path="/barber/timer" element={<BarberTimer />} />
        <Route path="/barber/walkin" element={<WalkInAdd />} />
        <Route path="/barber/profile" element={<BarberProfile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
