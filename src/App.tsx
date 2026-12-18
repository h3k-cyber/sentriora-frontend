import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'

// Public Pages
import Home from './pages/Home'
import Metis from './pages/Metis'
import Enterprise from './pages/Enterprise'
import Pricing from './pages/Pricing'
import RequestAccess from './pages/RequestAccess'
import Contact from './pages/Contact'
import About from './pages/About'
import Resources from './pages/Resources'
import Methodology from './pages/Methodology'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import NotFound from './pages/NotFound'

// Dashboard Pages
import DashboardLayout from './dashboard/DashboardLayout'
import Overview from './dashboard/Overview'
import Profile from './dashboard/Profile'
import Settings from './dashboard/Settings'
import Subscription from './dashboard/Subscription'
import Notifications from './dashboard/Notifications'
import Enquiries from './dashboard/Enquiries'
import MetisDemo from './dashboard/MetisDemo'

function PublicLayout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}

function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sentriora-bg flex items-center justify-center px-4 py-12">
      {children}
    </div>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-sentriora-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-3 border-sentriora-primary border-t-transparent"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: '/dashboard' }} />
  }

  return <>{children}</>
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/metis" element={<Metis />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/request-access" element={<RequestAccess />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
          <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
          <Route path="/forgot-password" element={<AuthLayout><ForgotPassword /></AuthLayout>} />
          <Route path="/reset-password" element={<AuthLayout><ResetPassword /></AuthLayout>} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/dashboard/overview" element={<Overview />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/settings" element={<Settings />} />
          <Route path="/dashboard/subscription" element={<Subscription />} />
          <Route path="/dashboard/notifications" element={<Notifications />} />
          <Route path="/dashboard/enquiries" element={<Enquiries />} />
          <Route path="/dashboard/metis" element={<MetisDemo />} />
          <Route path="/dashboard" element={<Navigate to="/dashboard/overview" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App