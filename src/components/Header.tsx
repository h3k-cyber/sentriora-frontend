import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Shield, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'METIS', href: '/metis' },
  { label: 'Enterprise', href: '/enterprise' },
  { label: 'Resources', href: '/resources' },
  { label: 'Pricing', href: '/pricing' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-sentriora-bg/95 backdrop-blur-sm border-b border-sentriora-border' : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity" aria-label="Sentriora Home">
            <Shield className="w-8 h-8 text-sentriora-primary" />
            <span className="text-xl font-bold tracking-tight">SENTRIORA</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'text-sentriora-primary'
                    : 'text-sentriora-muted hover:text-sentriora-text'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            {user ? (
              <Link
                to="/dashboard/overview"
                className="btn-primary text-sm"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">
                  Login
                </Link>
                <Link to="/request-access" className="btn-primary text-sm">
                  Request Access
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-sentriora-text hover:text-sentriora-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2 border-t border-sentriora-border">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`block px-2 py-2 text-base font-medium rounded-lg transition-colors ${
                  location.pathname === item.href
                    ? 'bg-sentriora-primary/10 text-sentriora-primary'
                    : 'text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-surface'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-sentriora-border flex flex-col gap-3">
              {user ? (
                <Link to="/dashboard/overview" className="btn-primary w-full text-center">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary w-full text-center">
                    Login
                  </Link>
                  <Link to="/request-access" className="btn-primary w-full text-center">
                    Request Access
                  </Link>
                </>
              )}
              {user && (
                <button
                  onClick={signOut}
                  className="btn-ghost w-full text-left justify-start text-sentriora-muted hover:text-sentriora-text"
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
