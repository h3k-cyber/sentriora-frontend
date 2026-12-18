import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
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

  return <Outlet />
}
