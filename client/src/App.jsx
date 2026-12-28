import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import ProtectedRoute from './components/ProtectedRoute.jsx'

const Login = lazy(() => import('./pages/Login.jsx'))
const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const IntegratedRoom = lazy(() => import('./pages/IntegratedRoom.jsx'))
const SignLanguageDemo = lazy(() => import('./pages/SignLanguageDemo.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'))

import Loader from './components/Loader.jsx';
import MainLayout from './components/MainLayout.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="h-screen flex items-center justify-center"><Loader size="large" /></div>}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<ComingSoon />} />

          {/* Protected Routes Group */}
          <Route element={<ProtectedRoute />}>
            {/* Dashboard Layout Routes */}
            <Route element={<MainLayout />}>
              <Route path="/demo" element={<SignLanguageDemo />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Profile />} />
            </Route>

            {/* Room Routes */}
            <Route path="/integrated-room/:roomId" element={<IntegratedRoom />} />
          </Route>

          {/* Redirects & Legacy Paths */}
          <Route path="/profile" element={<Navigate to="/settings" replace />} />
          <Route path="/room/:roomId" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <SpeedInsights />
    </BrowserRouter>
  )
}
