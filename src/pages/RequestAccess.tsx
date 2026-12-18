import { useState } from 'react'
import { Shield, Mail, User, Building2, Briefcase, ArrowRight, CheckCircle, AlertCircle, Link } from 'lucide-react'

const useCases = [
  { value: 'bug-bounty', label: 'Bug Bounty & Vulnerability Research' },
  { value: 'pentesting', label: 'Penetration Testing & Red Teaming' },
  { value: 'appsec', label: 'Application Security Program' },
  { value: 'compliance', label: 'Compliance & Audit Preparation' },
  { value: 'incident-response', label: 'Incident Response & Threat Hunting' },
  { value: 'other', label: 'Other' },
]

const teamSizes = [
  { value: '1', label: 'Just me' },
  { value: '2-5', label: '2–5 people' },
  { value: '6-15', label: '6–15 people' },
  { value: '16-50', label: '16–50 people' },
  { value: '50+', label: '50+ people' },
]

export default function RequestAccess() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: '',
    teamSize: '',
    useCase: '',
    description: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.company.trim()) newErrors.company = 'Company/Organization is required'
    if (!formData.role.trim()) newErrors.role = 'Role/Title is required'
    if (!formData.teamSize) newErrors.teamSize = 'Please select team size'
    if (!formData.useCase) newErrors.useCase = 'Please select primary use case'
    if (!formData.description.trim()) newErrors.description = 'Please describe your use case'
    else if (formData.description.trim().length < 50) newErrors.description = 'Please provide at least 50 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again or contact us directly.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-sentriora-bg flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center card animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="heading-3 mb-3">Request Submitted</h2>
          <p className="body mb-8">
            Thank you for your interest in METIS. Our team will review your request and respond within 2–3 business days.
          </p>
          <p className="body-sm text-sentriora-muted">
            Check your email for a confirmation. If you don't see it, check your spam folder.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
              <Shield className="w-4 h-4" />
              Private Beta — Invitation Only
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">Request <span className="text-sentriora-primary">METIS Access</span></h1>
            <p className="body-lg mb-10 max-w-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              METIS is currently in private beta. We're onboarding security teams gradually to ensure
              a high-quality experience. Tell us about your work and we'll evaluate your request.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info Panel */}
            <div className="lg:sticky lg:top-24">
              <div className="card p-8">
                <h2 className="heading-3 mb-4">What Happens Next</h2>
                <ol className="space-y-6">
                  {[
                    'Submit your request with details about your team and use case',
                    'Our team reviews applications weekly',
                    'Approved applicants receive an invitation link',
                    'Set up your workspace and invite your team',
                    'Start evaluating METIS with full access',
                  ].map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center font-medium text-sm">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-medium text-sentriora-text">{step.split(' ').slice(0, 3).join(' ')}...</p>
                        <p className="body-sm">{step}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                  <h3 className="font-medium text-sentriora-text mb-2">Ideal Beta Participants</h3>
                  <ul className="space-y-2 body-sm">
                    {[
                      'Active security teams (internal or consultancy)',
                      'Bug bounty hunters with consistent programs',
                      'AppSec engineers building security programs',
                      'Red team operators needing better tooling',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-sentriora-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Form Panel */}
            <div>
              <div className="card p-8">
                <h2 className="heading-3 mb-2">Request Invitation</h2>
                <p className="body-sm text-sentriora-muted mb-8">All fields are required. We review every application manually.</p>

                {status === 'error' && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3 text-red-400">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p className="body-sm">{errorMessage}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="label">Full Name</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`input ${errors.fullName ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="Jane Smith"
                        disabled={status === 'submitting'}
                      />
                      {errors.fullName && <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="label">Work Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`input ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="jane@company.com"
                        disabled={status === 'submitting'}
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="label">Company / Organization</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className={`input ${errors.company ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="Acme Security"
                        disabled={status === 'submitting'}
                      />
                      {errors.company && <p className="mt-1 text-sm text-red-400">{errors.company}</p>}
                    </div>
                    <div>
                      <label htmlFor="role" className="label">Role / Title</label>
                      <input
                        type="text"
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className={`input ${errors.role ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="Senior Security Engineer"
                        disabled={status === 'submitting'}
                      />
                      {errors.role && <p className="mt-1 text-sm text-red-400">{errors.role}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="teamSize" className="label">Team Size</label>
                      <select
                        id="teamSize"
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={handleChange}
                        className={`input ${errors.teamSize ? 'border-red-500 focus:ring-red-500' : ''}`}
                        disabled={status === 'submitting'}
                      >
                        <option value="">Select team size</option>
                        {teamSizes.map((size) => (
                          <option key={size.value} value={size.value}>{size.label}</option>
                        ))}
                      </select>
                      {errors.teamSize && <p className="mt-1 text-sm text-red-400">{errors.teamSize}</p>}
                    </div>
                    <div>
                      <label htmlFor="useCase" className="label">Primary Use Case</label>
                      <select
                        id="useCase"
                        name="useCase"
                        value={formData.useCase}
                        onChange={handleChange}
                        className={`input ${errors.useCase ? 'border-red-500 focus:ring-red-500' : ''}`}
                        disabled={status === 'submitting'}
                      >
                        <option value="">Select use case</option>
                        {useCases.map((uc) => (
                          <option key={uc.value} value={uc.value}>{uc.label}</option>
                        ))}
                      </select>
                      {errors.useCase && <p className="mt-1 text-sm text-red-400">{errors.useCase}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="label">Describe Your Use Case (min 50 characters)</label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={5}
                      className={`input ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Tell us about your security program, current tooling, what you're looking to achieve with METIS, and any specific requirements..."
                      disabled={status === 'submitting'}
                    />
                    {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
                    <p className="mt-1 text-xs text-sentriora-muted">
                      {formData.description.length}/500 characters
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full"
                  >
                    {status === 'submitting' ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Request
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center body-sm text-sentriora-muted">
                  By submitting, you agree to our <Link to="/privacy" className="link">Privacy Policy</Link> and
                  <Link to="/terms" className="link">Terms of Service</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
