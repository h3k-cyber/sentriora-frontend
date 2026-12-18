import { useState } from 'react'
import { Shield, User, Mail, Lock, Building2, Camera, CheckCircle, AlertCircle, Save } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    company: user?.user_metadata?.company || '',
    role: user?.user_metadata?.role || '',
    bio: user?.user_metadata?.bio || '',
  })
  const [avatarUrl, setAvatarUrl] = useState(user?.user_metadata?.avatar_url || '')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('saving')
    setMessage('')

    const { error } = await updateProfile({
      full_name: formData.fullName,
      avatar_url: avatarUrl || undefined,
    })

    if (error) {
      setStatus('error')
      setMessage(error.message)
    } else {
      setStatus('success')
      setMessage('Profile updated successfully')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // In a real app, upload to Supabase Storage
      const reader = new FileReader()
      reader.onload = (event) => {
        setAvatarUrl(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="heading-2">Profile</h1>
        <p className="body-sm text-sentriora-muted mt-1">Manage your personal information and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center gap-8 p-6 bg-sentriora-bg rounded-xl border border-sentriora-border mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-3xl font-bold overflow-hidden">
              {avatarUrl ? (
                <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                formData.fullName?.split(' ').map((n: string) => n[0]).join('') || 'U'
              )}
            </div>
            <label className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-sentriora-primary text-sentriora-bg flex items-center justify-center cursor-pointer hover:bg-sentriora-primary-hover transition-colors">
              <Camera className="w-4 h-4" />
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="absolute inset-0 opacity-0 cursor-pointer" />
            </label>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-sentriora-text">{formData.fullName || 'Your Name'}</h2>
            <p className="text-sentriora-muted mt-1">{formData.email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.company && (
                <span className="px-3 py-1 bg-sentriora-primary/10 text-sentriora-primary text-sm rounded-full flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {formData.company}
                </span>
              )}
              {formData.role && (
                <span className="px-3 py-1 bg-sentriora-secondary/10 text-sentriora-secondary text-sm rounded-full flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {formData.role}
                </span>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="label">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className={`input pl-10 ${errors.fullName ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="Jane Smith"
                />
              </div>
              {errors.fullName && <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`input pl-10 ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="jane@company.com"
                  disabled
                />
              </div>
              <p className="mt-1 body-sm text-sentriora-muted">Email cannot be changed here. Contact support for changes.</p>
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="company" className="label">Company</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="input pl-10"
                  placeholder="Acme Security"
                />
              </div>
            </div>

            <div>
              <label htmlFor="role" className="label">Role / Title</label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className="input pl-10"
                  placeholder="Senior Security Engineer"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="bio" className="label">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              rows={4}
              className="input"
              placeholder="Tell us about your security background, interests, certifications..."
            />
            <p className="mt-1 body-sm text-sentriora-muted">{formData.bio.length}/500 characters</p>
          </div>

          {status !== 'idle' && (
            <div className={`p-4 rounded-lg flex items-center gap-3 ${
              status === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
              status === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
              'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-primary'
            } animate-fade-in`}>
              {status === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
              {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
              {status === 'saving' && (
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
              )}
              <p className="body-sm">{message || (status === 'saving' ? 'Saving...' : '')}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'saving'}
            className="btn-primary flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {status === 'saving' ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Security Section */}
      <div className="card">
        <h2 className="heading-3 mb-6">Security</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
            <div className="flex items-center gap-4">
              <Lock className="w-5 h-5 text-sentriora-muted" />
              <div>
                <p className="font-medium text-sentriora-text">Password</p>
                <p className="body-sm text-sentriora-muted">Last changed: Never (demo account)</p>
              </div>
            </div>
            <a href="/dashboard/settings" className="btn-secondary text-sm">Change Password</a>
          </div>

          <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
            <div className="flex items-center gap-4">
              <Shield className="w-5 h-5 text-sentriora-muted" />
              <div>
                <p className="font-medium text-sentriora-text">Two-Factor Authentication</p>
                <p className="body-sm text-sentriora-muted">Not enabled</p>
              </div>
            </div>
            <a href="/dashboard/settings" className="btn-secondary text-sm">Enable 2FA</a>
          </div>

          <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
            <div className="flex items-center gap-4">
              <User className="w-5 h-5 text-sentriora-muted" />
              <div>
                <p className="font-medium text-sentriora-text">Active Sessions</p>
                <p className="body-sm text-sentriora-muted">1 active session (this device)</p>
              </div>
            </div>
            <a href="/dashboard/settings" className="btn-secondary text-sm">Manage Sessions</a>
          </div>
        </div>
      </div>
    </div>
  )
}
