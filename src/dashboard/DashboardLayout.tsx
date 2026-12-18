import { ReactNode, useState } from 'react'
import { Link, useLocation, NavLink, Outlet } from 'react-router-dom'
import { Shield, LayoutDashboard, User, Settings, CreditCard, Bell, Mail, Cpu, LogOut, ChevronLeft, X, Menu } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'Overview', href: '/dashboard/overview', icon: LayoutDashboard },
  { label: 'Profile', href: '/dashboard/profile', icon: User },
  { label: 'Account Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'Subscription', href: '/dashboard/subscription', icon: CreditCard },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Enquiries', href: '/dashboard/enquiries', icon: Mail },
  { label: 'METIS Demo', href: '/dashboard/metis', icon: Cpu },
]

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-sentriora-bg flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative z-50 h-full lg:h-screen bg-sentriora-surface border-r border-sentriora-border transition-all duration-300 flex flex-col ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        aria-label="Dashboard navigation"
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sentriora-border">
          <Link to="/dashboard/overview" className="flex items-center gap-2 text-sentriora-text" aria-label="Dashboard Home">
            <Shield className="w-8 h-8 text-sentriora-primary flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-xl font-bold tracking-tight">SENTRIORA</span>}
          </Link>
          {!sidebarCollapsed && (
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 text-sentriora-muted hover:text-sentriora-text transition-colors rounded"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronLeft className={`w-5 h-5 ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-sentriora-primary/10 text-sentriora-primary'
                  : 'text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-bg'
                }
                ${sidebarCollapsed ? 'justify-center' : ''}
              `}
              title={sidebarCollapsed ? item.label : undefined}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-3 border-t border-sentriora-border">
          {sidebarCollapsed ? (
            <div className="flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-sm font-medium">
                {user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-sm font-medium">
                {user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sentriora-text truncate">{user?.user_metadata?.full_name || user?.email}</p>
                <p className="text-xs text-sentriora-muted truncate">{user?.email}</p>
              </div>
            </div>
          )}
          {!sidebarCollapsed && (
            <div className="mt-3 space-y-1">
              <Link to="/dashboard/profile" className="btn-ghost w-full text-left justify-start text-sm">
                Profile
              </Link>
              <button
                onClick={signOut}
                className="btn-ghost w-full text-left justify-start text-sm text-sentriora-muted hover:text-red-400"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        {/* Top Bar */}
        <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-sentriora-bg/95 backdrop-blur-sm border-b border-sentriora-border lg:ml-0">
          <div className="flex items-center justify-between h-full px-4 lg:px-6">
            <button
              className="lg:hidden p-2 text-sentriora-text hover:text-sentriora-primary transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-4">
              <Link to="/" className="btn-ghost text-sm hidden sm:flex">
                View Site
              </Link>
              <div className="hidden lg:flex items-center gap-3 px-3 py-2 bg-sentriora-surface rounded-lg border border-sentriora-border">
                <div className="w-8 h-8 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-sm font-medium">
                  {user?.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-sentriora-text">{user?.user_metadata?.full_name || 'User'}</p>
                  <p className="text-xs text-sentriora-muted">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 pt-16 lg:pt-20 pb-8 px-4 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
