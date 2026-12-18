import { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Shield, Lock, Eye, EyeOff, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { updatePassword } = useAuth()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'validating' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [tokenValid, setTokenValid] = useState(true)

  useEffect(() => {
    // The token is in the URL hash fragment from Supabase
    // We need to set the session from the URL
    const hash = window.location.hash
    if (hash) {
      // Supabase will handle this automatically via detectSessionInUrl
      // Just verify we have a valid recovery token
      const params = new URLSearchParams(hash.substring(1))
      if (!params.get('type') || params.get('type') !== 'recovery') {
        setTokenValid(false)
        setErrorMessage('Invalid or expired reset link. Please request a new one.')
      }
    } else {
      setTokenValid(false)
      setErrorMessage('Invalid or expired reset link. Please request a new one.')
    }
  }, [])

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    else if (!/[A-Z]/.test(password)) newErrors.password = 'Password must contain an uppercase letter'
    else if (!/[a-z]/.test(password)) newErrors.password = 'Password must contain a lowercase letter'
    else if (!/[0-9]/.test(password)) newErrors.password = 'Password must contain a number'
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate() || !tokenValid) return

    setStatus('submitting')
    setErrorMessage('')

    const { error } = await updatePassword(password)

    if (error) {
      setStatus('error')
      setErrorMessage(error.message)
    } else {
      setStatus('success')
      setTimeout(() => navigate('/login?reset=success', { replace: true }), 2000)
    }
  }

  const handleChange = (name: string, value: string) => {
    if (name === 'password') setPassword(value)
    if (name === 'confirmPassword') setConfirmPassword(value)
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const getPasswordStrength = (pwd: string) => {
    let strength = 0
    if (pwd.length >= 8) strength++
    if (/[A-Z]/.test(pwd)) strength++
    if (/[a-z]/.test(pwd)) strength++
    if (/[0-9]/.test(pwd)) strength++
    if (/[^A-Za-z0-9]/.test(pwd)) strength++
    return strength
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
        <h2 className="heading-3 mb-3">Password Updated</h2>
        <p className="body mb-6">
          Your password has been successfully reset. You can now sign in with your new password.
        </p>
        <p className="body-sm text-sentriora-muted">
          Redirecting to login...
        </p>
      </div>
    )
  }

  if (!tokenValid) {
    return (
      <div className="w-full max-w-md text-center card p-8 animate-fade-in">
        <Link to="/" className="inline-flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity mb-8">
          <Shield className="w-10 h-10 text-sentriora-primary" />
          <span className="text-2xl font-bold tracking-tight">SENTRIORA</span>
        </Link>
        <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="heading-3 mb-3">Invalid Reset Link</h2>
        <p className="body mb-6 text-red-400">{errorMessage}</p>
        <Link to="/forgot-password" className="btn-secondary inline-flex">
          <ArrowLeft className="w-4 h-4" />
          Request New Link
        </Link>
      </div>
    )
  }

  const passwordStrength = getPasswordStrength(password)
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500']

  return (
    <div className="w-full max-w-md">
      <Link to="/" className="inline-flex items-center gap-2 text-sentriora-text hover:opacity-80 transition-opacity mb-8">
        <Shield className="w-10 h-10 text-sentriora-primary" />
        <span className="text-2xl font-bold tracking-tight">SENTRIORA</span>
      </Link>

      <div className="text-center mb-8">
        <h1 className="heading-2 mb-2">Reset Password</h1>
        <p className="body">Enter your new password below</p>
      </div>

      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3 text-red-400 animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="body-sm">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="password" className="label">New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={password}
              onChange={(e) => handleChange('password', e.target.value)}
              className={`input pl-10 pr-12 ${errors.password ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder="••••••••"
              disabled={status === 'submitting'}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sentriora-muted hover:text-sentriora-text transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}

          {password && (
            <div className="mt-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-1.5 bg-sentriora-border rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strengthColors[passwordStrength - 1] || 'bg-sentriora-border'}`}
                    style={{ width: `${(passwordStrength / 5) * 100}%` }}
                  />
                </div>
                <span className="body-sm text-sentriora-muted w-24 text-right">
                  {strengthLabels[passwordStrength - 1] || ''}
                </span>
              </div>
              <p className="body-sm text-sentriora-muted">
                Minimum 8 characters with uppercase, lowercase, and number
              </p>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="label">Confirm New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
            <input
              type={showPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              className={`input pl-10 ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder="••••••••"
              disabled={status === 'submitting'}
              autoComplete="new-password"
            />
          </div>
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full"
        >
          {status === 'submitting' ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
              Resetting...
            </>
          ) : (
            'Reset Password'
          )}
        </button>
      </form>

      <p className="mt-8 text-center body-sm text-sentriora-muted">
        <Link to="/login" className="link">
          <ArrowLeft className="w-4 h-4 inline mr-1" />
          Back to Login
        </Link>
      </p>
    </div>
  )
}
