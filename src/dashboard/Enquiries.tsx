import { useState } from 'react'
import { Mail, Send, CheckCircle, AlertCircle, FileText, Clock, ArrowRight, Filter, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const enquiries = [
  { id: 'ENQ-001', type: 'enterprise', subject: 'Web Application Assessment Scope', status: 'in_progress', priority: 'high', createdAt: '2026-01-10', updatedAt: '2026-01-12', messages: 4 },
  { id: 'ENQ-002', type: 'general', subject: 'METIS API Integration Questions', status: 'open', priority: 'medium', createdAt: '2026-01-11', updatedAt: '2026-01-11', messages: 2 },
  { id: 'ENQ-003', type: 'partnership', subject: 'Technology Partnership Proposal', status: 'waiting_customer', priority: 'low', createdAt: '2026-01-08', updatedAt: '2026-01-10', messages: 3 },
  { id: 'ENQ-004', type: 'enterprise', subject: 'Cloud Infrastructure Audit Timeline', status: 'resolved', priority: 'high', createdAt: '2026-01-05', updatedAt: '2026-01-09', messages: 6 },
  { id: 'ENQ-005', type: 'general', subject: 'Private Beta Access Timeline', status: 'open', priority: 'medium', createdAt: '2026-01-12', updatedAt: '2026-01-12', messages: 1 },
]

const statusConfig = {
  open: { label: 'Open', color: 'bg-sentriora-primary/20 text-sentriora-primary' },
  in_progress: { label: 'In Progress', color: 'bg-sentriora-secondary/20 text-sentriora-secondary' },
  waiting_customer: { label: 'Waiting on You', color: 'bg-yellow-500/20 text-yellow-400' },
  resolved: { label: 'Resolved', color: 'bg-green-500/20 text-green-400' },
  closed: { label: 'Closed', color: 'bg-sentriora-border text-sentriora-muted' },
}

const typeConfig = {
  enterprise: { label: 'Enterprise Services', icon: '🏢' },
  general: { label: 'General Inquiry', icon: '❓' },
  partnership: { label: 'Partnership', icon: '🤝' },
  media: { label: 'Media & Press', icon: '📰' },
  careers: { label: 'Careers', icon: '💼' },
}

export default function Enquiries() {
  const [filter, setFilter] = useState<'all' | 'open' | 'in_progress' | 'waiting_customer' | 'resolved'>('all')
  const [selectedEnquiry, setSelectedEnquiry] = useState<typeof enquiries[0] | null>(null)

  const filteredEnquiries = enquiries.filter(e => filter === 'all' || e.status === filter)

  const statusCounts = {
    all: enquiries.length,
    open: enquiries.filter(e => e.status === 'open').length,
    in_progress: enquiries.filter(e => e.status === 'in_progress').length,
    waiting_customer: enquiries.filter(e => e.status === 'waiting_customer').length,
    resolved: enquiries.filter(e => e.status === 'resolved').length,
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="heading-2">Enquiries</h1>
          <p className="body-sm text-sentriora-muted mt-1">Track and manage your conversations with Sentriora</p>
        </div>
        <Link to="/contact" className="btn-primary flex items-center gap-2">
          <Send className="w-4 h-4" />
          New Enquiry
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Enquiry status filters">
          {[
            { value: 'all', label: 'All' },
            { value: 'open', label: 'Open' },
            { value: 'in_progress', label: 'In Progress' },
            { value: 'waiting_customer', label: 'Waiting on You' },
            { value: 'resolved', label: 'Resolved' },
          ].map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => setFilter(f.value as typeof filter)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === f.value
                  ? 'bg-sentriora-primary text-sentriora-bg'
                  : 'bg-sentriora-surface text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-surface-hover'
              }`}
            >
              {f.label}
              <span className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
                filter === f.value ? 'bg-sentriora-bg text-sentriora-primary' : 'bg-sentriora-border text-sentriora-muted'
              }`}>
                {statusCounts[f.value as keyof typeof statusCounts]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries List */}
      <div className="card overflow-hidden">
        {filteredEnquiries.length === 0 ? (
          <div className="p-12 text-center">
            <Mail className="w-12 h-12 text-sentriora-muted mx-auto mb-4" />
            <h3 className="heading-3 mb-2">No enquiries found</h3>
            <p className="body-sm text-sentriora-muted">Try adjusting your filter or create a new enquiry</p>
          </div>
        ) : (
          <div className="divide-y divide-sentriora-border">
            {filteredEnquiries.map((enquiry) => (
              <div
                key={enquiry.id}
                className="p-6 hover:bg-sentriora-bg/50 transition-colors cursor-pointer"
                onClick={() => setSelectedEnquiry(enquiry)}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-xl">
                      {typeConfig[enquiry.type as keyof typeof typeConfig]?.icon || '📧'}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium text-sentriora-text">{enquiry.subject}</h4>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusConfig[enquiry.status as keyof typeof statusConfig].color}`}>
                          {statusConfig[enquiry.status as keyof typeof statusConfig].label}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-medium bg-sentriora-border text-sentriora-muted rounded-full">
                          {typeConfig[enquiry.type as keyof typeof typeConfig]?.label || enquiry.type}
                        </span>
                        {enquiry.priority === 'high' && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-red-500/20 text-red-400 rounded-full">High Priority</span>
                        )}
                      </div>
                      <p className="body-sm text-sentriora-muted mt-1">
                        Created {new Date(enquiry.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        • Updated {new Date(enquiry.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        • {enquiry.messages} messages
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sentriora-muted">
                    <Clock className="w-4 h-4" />
                    <span className="body-sm">View details</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setSelectedEnquiry(null)}>
          <div className="bg-sentriora-surface rounded-xl border border-sentriora-border w-full max-w-3xl max-h-[80vh] flex flex-col animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-sentriora-border flex items-center justify-between">
              <div>
                <h3 className="heading-3">{selectedEnquiry.subject}</h3>
                <p className="body-sm text-sentriora-muted mt-1">
                  {selectedEnquiry.id} • {typeConfig[selectedEnquiry.type as keyof typeof typeConfig]?.label}
                </p>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="p-2 text-sentriora-muted hover:text-sentriora-text transition-colors rounded-lg hover:bg-sentriora-bg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Status Timeline */}
              <div className="p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center text-sm font-medium">
                    {selectedEnquiry.messages}
                  </div>
                  <div>
                    <p className="font-medium text-sentriora-text">{selectedEnquiry.messages} messages in this thread</p>
                    <p className="body-sm text-sentriora-muted">Status: {statusConfig[selectedEnquiry.status as keyof typeof statusConfig].label}</p>
                  </div>
                </div>
              </div>

              {/* Mock Messages */}
              <div className="space-y-4">
                {[
                  { from: 'You', time: '2 days ago', content: 'Initial enquiry about web application assessment scope for our Q1 2026 program.' },
                  { from: 'Sentriora Team', time: '1 day ago', content: 'Thank you for reaching out. We\'d be happy to discuss your assessment needs. Could you share the target applications and preferred timeline?' },
                  { from: 'You', time: '1 day ago', content: 'We have 3 web applications (React/Node.js) and 2 APIs. Preferred start: February 15th. Budget range: $15k-25k.' },
                  { from: 'Sentriora Team', time: '4 hours ago', content: 'Perfect. That aligns well with our Point Assessment model. I\'ll send a detailed scope document and Statement of Work by end of day tomorrow.' },
                ].map((msg, i) => (
                  <div key={i} className={`flex gap-4 ${msg.from === 'You' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${msg.from === 'You' ? 'bg-sentriora-primary/10 text-sentriora-primary' : 'bg-sentriora-secondary/10 text-sentriora-secondary'}`}>
                      {msg.from === 'You' ? 'Y' : 'S'}
                    </div>
                    <div className={`flex-1 ${msg.from === 'You' ? 'text-right' : ''}`}>
                      <div className={`bg-sentriora-bg rounded-xl p-4 border border-sentriora-border ${msg.from === 'You' ? 'rounded-tr-none' : 'rounded-tl-none'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sentriora-text">{msg.from}</span>
                          <span className="body-sm text-sentriora-muted">{msg.time}</span>
                        </div>
                        <p className="body">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Form */}
              <div className="pt-4 border-t border-sentriora-border">
                <form className="space-y-4">
                  <textarea
                    placeholder="Type your reply..."
                    rows={3}
                    className="input"
                  />
                  <div className="flex justify-end gap-3">
                    <button type="button" className="btn-secondary" onClick={() => setSelectedEnquiry(null)}>Close</button>
                    <button type="submit" className="btn-primary">Send Reply</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
