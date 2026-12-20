import { useState } from 'react'
import { Users, Briefcase } from 'lucide-react'

const teamSizeOptions = [
  { value: '1', label: 'Just me' },
  { value: '2-5', label: '2–5 people' },
  { value: '6-15', label: '6–15 people' },
  { value: '16-50', label: '16–50 people' },
  { value: '50+', label: '50+ people' },
]

const useCaseOptions = [
  { value: 'bug-bounty', label: 'Bug Bounty' },
  { value: 'pentesting', label: 'Penetration Testing' },
  { value: 'appsec', label: 'Application Security' },
  { value: 'compliance', label: 'Compliance' },
  { value: 'incident-response', label: 'Incident Response' },
  { value: 'other', label: 'Other' },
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
    else if (formData.description.trim().length < 1) newErrors.description = 'Please provide at least 1 character'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      const record = {
        full_name: formData.fullName,
        email: formData.email,
        organization: formData.company,
        role: formData.role,
        reason: formData.description,
        status: 'pending',
      }

      const response = await fetch('https://wwwtxnijkksfmudyprsn.supabase.co/rest/v1/beta_requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'sb_publishable__bdMbIfPF6gNynXmh8jICA_rteQMPk8',
          'apikey': 'sb_publishable__bdMbIfPF6gNynXmh8jICA_rteQMPk8',
        },
        body: JSON.stringify(record),
      });

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error('Database error: ' + response.status + ' ' + errorText)
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.currentTarget as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    if (!target || !target.name) return
    const { name, value } = target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-sentriora-bg flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center card animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 12l2-7-2 7-5-5-5 5 2-7h5v-7h2v7h5z" />
            </svg>
          </div>
          <h2 className="heading-3 mb-3">Request Submitted</h2>
          <p className="body mb-8">
            Thank you for your interest in METIS. Our team will review your request and respond within 2–3 business days.
          </p>
          <a href="/" className="btn-secondary inline-flex">
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        <div>
          <h1 className="heading-1 mb-6">Request METIS Access</h1>
          <p className="body-lg mb-10">METIS is currently in private beta. We're onboarding security teams gradually to ensure a high-quality experience. Tell us about your work and we'll evaluate your request.</p>

          {status === 'error' && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3 text-red-400">
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 12l2-7-2 7-5-5-5 5 2-7h5v-7h2v7h5z" />
              </svg>
              <span className="ml-3">{errorMessage}</span>
            </div>
          )}

        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="heading-3 mb-6">Request Invitation</h2>
            <p className="body-sm text-sentriora-muted mb-8">All fields are required. We review every application manually.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="label">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleChange(e.target)}
                  className="input"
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
                  onChange={(e) => handleChange(e.target)}
                  className="input"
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
                  onChange={(e) => handleChange(e.target)}
                  className="input"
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
                  onChange={(e) => handleChange(e.target)}
                  className="input"
                  placeholder="Senior Security Engineer"
                  disabled={status === 'submitting'}
                />
                {errors.role && <p className="mt-1 text-sm text-red-400">{errors.role}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="teamSize" className="label">Team Size <span className="text-red-400">*</span></label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={(e) => handleChange(e.target)}
                  className={`input ${errors.teamSize ? 'border-red-500 focus:ring-red-500' : ''}`}
                  disabled={status === 'submitting'}
                >
                  <option value="">Select team size</option>
                  {teamSizeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {errors.teamSize && <p className="mt-1 text-sm text-red-400">{errors.teamSize}</p>}
              </div>

              <div>
                <label htmlFor="useCase" className="label">Primary Use Case <span className="text-red-400">*</span></label>
                <select
                  id="useCase"
                  name="useCase"
                  value={formData.useCase}
                  onChange={(e) => handleChange(e.target)}
                  className={`input ${errors.useCase ? 'border-red-500 focus:ring-red-500' : ''}`}
                  disabled={status === 'submitting'}
                >
                  <option value="">Select use case</option>
                  {useCaseOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {errors.useCase && <p className="mt-1 text-sm text-red-400">{errors.useCase}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="label">Describe Your Use Case</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={(e) => handleChange(e.target)}
                rows={5}
                className={`input ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="Tell us about your security program, current tooling, what you're looking to achieve with METIS, and any specific requirements..."
                disabled={status === 'submitting'}
              />
              {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
              <p className="mt-1 text-xs text-sentriora-muted">
                {formData.description.length}/2000 characters
              </p>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary w-full"
            >
              {status === 'submitting' ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  Submit Request
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 12l2-7-2 7-5-5-5 5 2-7h5v-7h2v7h5z" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center body-sm text-sentriora-muted">
            By submitting, you agree to our <a href="/privacy" className="link">Privacy Policy</a> and
            <a href="/terms" className="link">Terms of Service</a>.
          </p>
        </div>
      </div>
    </div>
  </>
  )
}