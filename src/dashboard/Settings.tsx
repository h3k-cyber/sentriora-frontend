import { useState } from 'react'
import { Shield, Lock, Bell, Moon, Globe, ShieldCheck, BellRing, Palette, Save, CheckCircle, AlertCircle, User, Eye, EyeOff, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const { user, updatePassword, signOut, updateProfile } = useAuth()
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'appearance' | 'danger'>('account')
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  // Account Settings
  const [accountData, setAccountData] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    company: user?.user_metadata?.company || '',
    role: user?.user_metadata?.role || '',
    timezone: 'UTC',
    language: 'en',
  })

  // Security Settings
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [twoFAEnabled, setTwoFAEnabled] = useState(false)
  const [securityErrors, setSecurityErrors] = useState<Record<string, string>>({})

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailFindings: true,
    emailReports: true,
    emailWeeklyDigest: true,
    emailMarketing: false,
    inAppFindings: true,
    inAppMentions: true,
    inAppAssignments: true,
    pushCritical: true,
    pushHigh: false,
  })

  // Appearance Settings
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('dark')
  const [compactMode, setCompactMode] = useState(false)
  const [animations, setAnimations] = useState(true)

  const handleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('saving')
    setMessage('')

    const { error } = await updateProfile({
      full_name: accountData.fullName,
    })

    if (error) {
      setStatus('error')
      setMessage(error.message)
    } else {
      setStatus('success')
      setMessage('Account settings saved')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleSecuritySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      setSecurityErrors({ confirmPassword: 'Passwords do not match' })
      return
    }
    if (newPassword.length < 8) {
      setSecurityErrors({ newPassword: 'Password must be at least 8 characters' })
      return
    }

    setStatus('saving')
    setMessage('')

    // In real app: verify current password first, then update
    const { error } = await updatePassword(newPassword)

    if (error) {
      setStatus('error')
      setMessage(error.message)
    } else {
      setStatus('success')
      setMessage('Password updated successfully')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleNotificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('saving')
    setMessage('')
    await new Promise(r => setTimeout(r, 500))
    setStatus('success')
    setMessage('Notification preferences saved')
    setTimeout(() => setStatus('idle'), 3000)
  }

  const handleAppearanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('saving')
    setMessage('')
    // Apply theme
    document.documentElement.classList.remove('light', 'dark')
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.classList.add(prefersDark ? 'dark' : 'light')
    } else {
      document.documentElement.classList.add(theme)
    }
    await new Promise(r => setTimeout(r, 300))
    setStatus('success')
    setMessage('Appearance settings saved')
    setTimeout(() => setStatus('idle'), 3000)
  }

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'danger', label: 'Danger Zone', icon: Shield },
  ] as const

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="heading-2">Settings</h1>
        <p className="body-sm text-sentriora-muted mt-1">Manage your account, security, and preferences</p>
      </div>

      {/* Tabs */}
      <div className="card overflow-hidden">
        <div className="border-b border-sentriora-border">
          <nav className="flex overflow-x-auto" aria-label="Settings tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-sentriora-primary text-sentriora-primary'
                    : 'border-transparent text-sentriora-muted hover:text-sentriora-text'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Account Tab */}
          {activeTab === 'account' && (
            <form onSubmit={handleAccountSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="label">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    value={accountData.fullName}
                    onChange={(e) => setAccountData(prev => ({ ...prev, fullName: e.target.value }))}
                    className="input"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={accountData.email}
                    className="input"
                    disabled
                  />
                  <p className="mt-1 body-sm text-sentriora-muted">Contact support to change email</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="label">Company</label>
                  <input
                    type="text"
                    id="company"
                    value={accountData.company}
                    onChange={(e) => setAccountData(prev => ({ ...prev, company: e.target.value }))}
                    className="input"
                    placeholder="Acme Security"
                  />
                </div>
                <div>
                  <label htmlFor="role" className="label">Role / Title</label>
                  <input
                    type="text"
                    id="role"
                    value={accountData.role}
                    onChange={(e) => setAccountData(prev => ({ ...prev, role: e.target.value }))}
                    className="input"
                    placeholder="Senior Security Engineer"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="timezone" className="label">Timezone</label>
                  <select
                    id="timezone"
                    value={accountData.timezone}
                    onChange={(e) => setAccountData(prev => ({ ...prev, timezone: e.target.value }))}
                    className="input"
                  >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="Europe/London">London (GMT/BST)</option>
                    <option value="Europe/Paris">Paris (CET/CEST)</option>
                    <option value="Asia/Tokyo">Tokyo (JST)</option>
                    <option value="Australia/Sydney">Sydney (AEST/AEDT)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="language" className="label">Language</label>
                  <select
                    id="language"
                    value={accountData.language}
                    onChange={(e) => setAccountData(prev => ({ ...prev, language: e.target.value }))}
                    className="input"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="ja">Japanese</option>
                  </select>
                </div>
              </div>

              {status !== 'idle' && activeTab === 'account' && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${
                  status === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                  status === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                  'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-primary'
                } animate-fade-in`}>
                  {status === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'saving' && <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>}
                  <p className="body-sm">{message || (status === 'saving' ? 'Saving...' : '')}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'saving'} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {status === 'saving' ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <form onSubmit={handleSecuritySubmit} className="space-y-8">
              <div>
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  Change Password
                </h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="currentPassword" className="label">Current Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        id="currentPassword"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="input pl-10 pr-12"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sentriora-muted hover:text-sentriora-text"
                      >
                        {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="newPassword" className="label">New Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        id="newPassword"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={`input pl-10 pr-12 ${securityErrors.newPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sentriora-muted hover:text-sentriora-text"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {securityErrors.newPassword && <p className="mt-1 text-sm text-red-400">{securityErrors.newPassword}</p>}
                  </div>
                  <div>
                    <label htmlFor="confirmPassword" className="label">Confirm New Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sentriora-muted" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`input pl-10 pr-12 ${securityErrors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sentriora-muted hover:text-sentriora-text"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {securityErrors.confirmPassword && <p className="mt-1 text-sm text-red-400">{securityErrors.confirmPassword}</p>}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-sentriora-border">
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  Two-Factor Authentication
                </h3>
                <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                  <div>
                    <p className="font-medium text-sentriora-text">Authenticator App</p>
                    <p className="body-sm text-sentriora-muted">Use Google Authenticator, Authy, or similar</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={twoFAEnabled}
                      onChange={(e) => setTwoFAEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-sentriora-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sentriora-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sentriora-primary"></div>
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-sentriora-border">
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Active Sessions
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sentriora-text">Current Session</p>
                        <p className="body-sm text-sentriora-muted">Chrome on Windows • Active now</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full">Current</span>
                  </div>
                  <p className="body-sm text-sentriora-muted">Only one active session (demo mode)</p>
                </div>
              </div>

              {status !== 'idle' && activeTab === 'security' && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${
                  status === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                  status === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                  'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-primary'
                } animate-fade-in`}>
                  {status === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'saving' && <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>}
                  <p className="body-sm">{message || (status === 'saving' ? 'Saving...' : '')}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'saving'} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {status === 'saving' ? 'Saving...' : 'Update Security Settings'}
              </button>
            </form>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <form onSubmit={handleNotificationSubmit} className="space-y-8">
              <div>
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Notifications
                </h3>
                <div className="space-y-4">
                  {[
                    { key: 'emailFindings', label: 'New Findings', desc: 'Email me when new findings are created in my projects' },
                    { key: 'emailReports', label: 'Report Ready', desc: 'Email me when assessment reports are generated' },
                    { key: 'emailWeeklyDigest', label: 'Weekly Digest', desc: 'Weekly summary of project activity and metrics' },
                    { key: 'emailMarketing', label: 'Product Updates', desc: 'Occasional emails about new features and updates' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border cursor-pointer">
                      <div>
                        <p className="font-medium text-sentriora-text">{item.label}</p>
                        <p className="body-sm text-sentriora-muted">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[item.key as keyof typeof notifications]}
                        onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                        className="w-5 h-5 text-sentriora-primary border-sentriora-border rounded focus:ring-sentriora-primary"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-sentriora-border">
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  In-App Notifications
                </h3>
                <div className="space-y-4">
                  {[
                    { key: 'inAppFindings', label: 'Finding Updates', desc: 'Notify me when findings are updated or commented on' },
                    { key: 'inAppMentions', label: 'Mentions', desc: 'Notify me when I\'m mentioned in comments' },
                    { key: 'inAppAssignments', label: 'Assignments', desc: 'Notify me when findings are assigned to me' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border cursor-pointer">
                      <div>
                        <p className="font-medium text-sentriora-text">{item.label}</p>
                        <p className="body-sm text-sentriora-muted">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[item.key as keyof typeof notifications]}
                        onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                        className="w-5 h-5 text-sentriora-primary border-sentriora-border rounded focus:ring-sentriora-primary"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-sentriora-border">
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <BellRing className="w-5 h-5" />
                  Push Notifications (Mobile)
                </h3>
                <div className="space-y-4">
                  {[
                    { key: 'pushCritical', label: 'Critical Findings Only', desc: 'Push notification for critical severity findings only' },
                    { key: 'pushHigh', label: 'High & Critical', desc: 'Push notification for high and critical severity findings' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border cursor-pointer">
                      <div>
                        <p className="font-medium text-sentriora-text">{item.label}</p>
                        <p className="body-sm text-sentriora-muted">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[item.key as keyof typeof notifications]}
                        onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                        className="w-5 h-5 text-sentriora-primary border-sentriora-border rounded focus:ring-sentriora-primary"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {status !== 'idle' && activeTab === 'notifications' && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${
                  status === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                  status === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                  'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-primary'
                } animate-fade-in`}>
                  {status === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'saving' && <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>}
                  <p className="body-sm">{message || (status === 'saving' ? 'Saving...' : '')}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'saving'} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {status === 'saving' ? 'Saving...' : 'Save Notification Preferences'}
              </button>
            </form>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <form onSubmit={handleAppearanceSubmit} className="space-y-8">
              <div>
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Moon className="w-5 h-5" />
                  Theme
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'dark', label: 'Dark', desc: 'Always use dark mode' },
                    { value: 'light', label: 'Light', desc: 'Always use light mode' },
                    { value: 'system', label: 'System', desc: 'Match your OS setting' },
                  ].map((option) => (
                    <label key={option.value} className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      theme === option.value
                        ? 'border-sentriora-primary bg-sentriora-primary/5'
                        : 'border-sentriora-border hover:border-sentriora-muted/50'
                    }`}>
                      <input
                        type="radio"
                        name="theme"
                        value={option.value}
                        checked={theme === option.value}
                        onChange={(e) => setTheme(e.target.value as typeof theme)}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          option.value === 'dark' ? 'bg-sentriora-surface border border-sentriora-border' :
                          option.value === 'light' ? 'bg-white border border-gray-200' :
                          'bg-gradient-to-br from-sentriora-surface to-white border border-sentriora-border'
                        }`}>
                          {option.value === 'dark' && <Moon className="w-5 h-5 text-sentriora-primary" />}
                          {option.value === 'light' && <Moon className="w-5 h-5 text-gray-400" />}
                          {option.value === 'system' && <Globe className="w-5 h-5 text-sentriora-secondary" />}
                        </div>
                        <div>
                          <p className="font-medium text-sentriora-text">{option.label}</p>
                          <p className="body-sm text-sentriora-muted">{option.desc}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-sentriora-border">
                <h3 className="heading-3 mb-4 flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Display
                </h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border cursor-pointer">
                    <div>
                      <p className="font-medium text-sentriora-text">Compact Mode</p>
                      <p className="body-sm text-sentriora-muted">Reduce spacing for more content density</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={compactMode}
                      onChange={(e) => setCompactMode(e.target.checked)}
                      className="w-5 h-5 text-sentriora-primary border-sentriora-border rounded focus:ring-sentriora-primary"
                    />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border cursor-pointer">
                    <div>
                      <p className="font-medium text-sentriora-text">Animations</p>
                      <p className="body-sm text-sentriora-muted">Enable transitions and micro-animations</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={animations}
                      onChange={(e) => setAnimations(e.target.checked)}
                      className="w-5 h-5 text-sentriora-primary border-sentriora-border rounded focus:ring-sentriora-primary"
                    />
                  </label>
                </div>
              </div>

              {status !== 'idle' && activeTab === 'appearance' && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${
                  status === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                  status === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                  'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-primary'
                } animate-fade-in`}>
                  {status === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                  {status === 'saving' && <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>}
                  <p className="body-sm">{message || (status === 'saving' ? 'Saving...' : '')}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'saving'} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {status === 'saving' ? 'Saving...' : 'Save Appearance Settings'}
              </button>
            </form>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && (
            <div className="space-y-8">
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-red-300">Danger Zone</h3>
                    <p className="body-sm text-sentriora-muted">These actions are irreversible. Proceed with caution.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                  <div>
                    <p className="font-medium text-sentriora-text">Sign Out All Sessions</p>
                    <p className="body-sm text-sentriora-muted">Sign out of all devices except this one</p>
                  </div>
                  <button className="btn-ghost text-red-400 hover:bg-red-500/10">Sign Out Everywhere</button>
                </div>

                <div className="flex items-center justify-between p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                  <div>
                    <p className="font-medium text-sentriora-text">Delete Account</p>
                    <p className="body-sm text-sentriora-muted">Permanently delete your account and all data</p>
                  </div>
                  <button className="btn-ghost text-red-400 hover:bg-red-500/10">Delete Account</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
