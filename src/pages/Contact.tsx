import { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Building2, User, Briefcase, Phone } from 'lucide-react'

type ContactType = 'general' | 'enterprise' | 'partnership' | 'media' | 'careers'

const contactTypes: { value: ContactType; label: string; description: string }[] = [
  { value: 'enterprise', label: 'Enterprise Services', description: 'Security assessments, continuous programs, advisory retainers' },
  { value: 'general', label: 'General Inquiry', description: 'Questions about Sentriora, METIS, or our approach' },
  { value: 'partnership', label: 'Partnerships', description: 'Technology partnerships, integrations, channel partnerships' },
  { value: 'media', label: 'Media & Press', description: 'Press inquiries, speaking opportunities, analyst relations' },
  { value: 'careers', label: 'Careers', description: 'Join our team — security researchers, engineers, consultants' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    contactType: 'enterprise' as ContactType,
    fullName: '',
    email: '',
    company: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 20) newErrors.message = 'Please provide at least 20 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again or email us directly.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  if (status === 'success') {
    return (
      <section className="min-h-screen bg-sentriora-bg flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center card animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="heading-3 mb-3">Message Sent</h2>
          <p className="body mb-8">
            Thank you for reaching out. We'll respond within 1–2 business days.
          </p>
          <a href="/" className="link body-sm">Return to Homepage</a>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6 animate-slide-up">Get in <span className="text-sentriora-primary">Touch</span></h1>
            <p className="body-lg mb-10 max-w-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              Whether you're scoping a security assessment, evaluating METIS, or just have a question —
              we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Mail, title: 'Email', primary: 'hello@sentriora.com', secondary: 'General inquiries', tertiary: 'enterprise@sentriora.com for sales' },
              { icon: MapPin, title: 'Location', primary: 'Distributed Team', secondary: 'Primary: London, UK', tertiary: 'Remote-first globally' },
              { icon: Clock, title: 'Response Time', primary: '1–2 Business Days', secondary: 'Enterprise: 4hr SLA available', tertiary: 'Critical: 24/7 escalation' },
            ].map((item, i) => (
              <div key={item.title} className="card text-center animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-3 mb-2">{item.title}</h3>
                <p className="font-medium text-sentriora-text mb-1">{item.primary}</p>
                <p className="body-sm">{item.secondary}</p>
                <p className="body-sm text-sentriora-muted mt-1">{item.tertiary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Type Selector */}
            <div className="lg:sticky lg:top-24">
              <div className="card p-8">
                <h2 className="heading-3 mb-6">What Can We Help With?</h2>
                <div className="space-y-3">
                  {contactTypes.map((type) => (
                    <label
                      key={type.value}
                      className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.contactType === type.value
                          ? 'border-sentriora-primary bg-sentriora-primary/5'
                          : 'border-sentriora-border hover:border-sentriora-muted/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="contactType"
                        value={type.value}
                        checked={formData.contactType === type.value}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 text-sentriora-primary border-sentriora-border focus:ring-sentriora-primary"
                      />
                      <div>
                        <p className="font-medium text-sentriora-text">{type.label}</p>
                        <p className="body-sm">{type.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Panel */}
            <div>
              <div className="card p-8">
                <h2 className="heading-3 mb-2">Send Us a Message</h2>
                <p className="body-sm text-sentriora-muted mb-8">We read every message and respond personally.</p>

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

                  <div>
                    <label htmlFor="company" className="label">Company (Optional)</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input"
                      placeholder="Acme Corp"
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="label">Message (min 20 characters)</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`input ${errors.message ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Tell us about your project, timeline, scope, or question..."
                      disabled={status === 'submitting'}
                    />
                    {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
                    <p className="mt-1 text-xs text-sentriora-muted">
                      {formData.message.length}/2000 characters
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
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center body-sm text-sentriora-muted">
                  By submitting, you agree to our <a href="/privacy" className="link">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Prefer a Call?</h2>
            <p className="body-lg">Schedule a 15-minute scoping call — no sales pitch, just technical discussion.</p>
          </div>
          <div className="max-w-xl mx-auto card p-8 text-center">
            <div className="flex items-center justify-center gap-2 text-sentriora-primary mb-4">
              <Phone className="w-6 h-6" />
              <span className="font-medium">Book a Scoping Call</span>
            </div>
            <p className="body mb-6">Available Mon–Fri, 9am–5pm GMT. Choose a time that works for you.</p>
            <a href="https://calendly.com/sentriora" target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex">
              View Availability
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

// Need to import ArrowRight
import { ArrowRight } from 'lucide-react'
