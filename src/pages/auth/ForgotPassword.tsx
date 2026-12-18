import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email format'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    const { error } = await resetPassword(email)

    if (error) {
      setStatus('error')
      setErrorMessage(error.message)
    } else {
      setStatus('success')
    }
  }

  if (status === 'success') {
    return (
      <div className="w-full max-w-md text-center card p-8 animate-fade-in">
        <Link to="/" className="inline-flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity mb-8">
          <Shield className="w-10 h-10 text-sentriora-primary" />
          <span className="text-2xl font-bold tracking-tight">SENTRIORA</span>
        </Link>
        <div className="w-16 h-16 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h2 className="heading-3 mb-3">Check Your Email</h2>
        <p className="body mb-6">
          If an account exists for <strong>{email}</strong>, we've sent a password reset link.
          The link expires in 1 hour.
        </p>
        <p className="body-sm text-sentriora-muted mb-6">
          Didn't receive it? Check your spam folder or <Link to="/forgot-password" className="link">try again</Link>.
        </p>
        <Link to="/login" className="btn-secondary inline-flex">
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <Link to="/" className="inline-flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity mb-8">
        <Shield className="w-10 h-10 text-sentriora-primary" />
        <span className="text-2xl font-bold tracking-tight">SENTRIORA</span>
      </Link>

      <div className="text-center mb-8">
        <h1 className="heading-2 mb-2">Forgot Password</h1>
        <p className="body">Enter your email and we'll send a reset link</p>
      </div>

      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3 text-red-400 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="body-sm">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }))
              }}
              className={`input pl-10 ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder="you@company.com"
              disabled={status === 'submitting'}
              autoComplete="email"
            />
          </div>
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full"
        >
          {status === 'submitting' ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
              Sending...
            </>
          ) : (
            'Send Reset Link'
          )}
        </button>
      </form>

      <p className="mt-8 text-center body-sm text-sentriora-muted">
        <Link to="/login" className="link">
          <ArrowLeft className="w-4 h-4 inline mr-1" />
          Back to Login
        </Link>
      </p>

      <p className="mt-4 text-center body-sm text-sentriora-muted">
        Need an account? <Link to="/register" className="link font-medium">Create one</Link>
      </p>
    </div>
  )
}
