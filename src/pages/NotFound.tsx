import { Link } from 'react-router-dom'
import { Shield, Home, Search, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-sentriora-bg flex items-center justify-center px-4">
      <div className="text-center card p-12 max-w-md w-full animate-fade-in">
        <Link to="/" className="inline-flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity mb-8">
          <Shield className="w-10 h-10 text-sentriora-primary" />
          <span className="text-2xl font-bold tracking-tight">SENTRIORA</span>
        </Link>

        <div className="mb-8">
          <div className="text-9xl font-bold text-sentriora-primary/20 mb-4">404</div>
          <h1 className="heading-2 mb-4">Page Not Found</h1>
          <p className="body-lg mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/" className="btn-primary w-full flex items-center justify-center gap-2">
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link to="/resources" className="btn-secondary w-full flex items-center justify-center gap-2">
            <Search className="w-4 h-4" />
            Browse Resources
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-ghost w-full flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        <p className="mt-8 body-sm text-sentriora-muted">
          Think this is a mistake? <Link to="/contact" className="link">Contact us</Link>
        </p>
      </div>
    </div>
  )
}
