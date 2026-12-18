import { Shield, CheckCircle, CreditCard, Calendar, ArrowRight, AlertCircle, Info } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentPlan = {
  name: 'Professional',
  price: '$299',
  period: '/month',
  status: 'active',
  renewsAt: '2026-02-15',
  features: [
    'Team workspace (up to 10 seats)',
    'Unlimited projects',
    'AI threat modeling (500/month)',
    'Finding management & tracking',
    'Full compliance mapping',
    'Team collaboration & RBAC',
    'Advanced AI credits',
    'Custom integrations (5)',
    'Priority email support',
  ],
  usage: {
    seats: { used: 3, limit: 10 },
    projects: { used: 7, limit: Infinity },
    aiCredits: { used: 47, limit: 500 },
    integrations: { used: 2, limit: 5 },
  },
}

const plans = [
  {
    name: 'Researcher',
    price: '$0',
    period: '/month',
    features: [
      'Single workspace',
      'Up to 5 active projects',
      'AI threat modeling (10/month)',
      'Finding management & tracking',
      'Basic compliance mapping',
      'Community support',
    ],
    cta: 'Downgrade',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '$299',
    period: '/month',
    features: [
      'Team workspace (up to 10 seats)',
      'Unlimited projects',
      'AI threat modeling (500/month)',
      'Finding management & tracking',
      'Full compliance mapping',
      'Team collaboration & RBAC',
      'Advanced AI credits',
      'Custom integrations (5)',
      'Priority email support',
    ],
    cta: 'Current Plan',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Unlimited workspaces & seats',
      'Unlimited projects',
      'Unlimited AI threat modeling',
      'Finding management & tracking',
      'Custom compliance frameworks',
      'Advanced RBAC & audit logs',
      'Unlimited AI credits',
      'Unlimited custom integrations',
      '24/7 dedicated support',
      'SSO/SAML & SCIM',
      'Customer-managed keys',
      'On-premise deployment option',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
]

export default function Subscription() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="heading-2">Subscription</h1>
        <p className="body-sm text-sentriora-muted mt-1">Manage your METIS plan and billing</p>
      </div>

      {/* Current Plan */}
      <div className="card p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="heading-3">{currentPlan.name}</h2>
                <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full">Active</span>
              </div>
              <p className="body-sm text-sentriora-muted mt-1">Renews on {new Date(currentPlan.renewsAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-3xl font-bold text-sentriora-text">{currentPlan.price}</p>
              <p className="body-sm text-sentriora-muted">{currentPlan.period}</p>
            </div>
            <Link to="/pricing" className="btn-secondary">Change Plan</Link>
          </div>
        </div>

        {/* Usage Bars */}
        <div className="mt-8 pt-8 border-t border-sentriora-border">
          <h3 className="font-medium text-sentriora-text mb-6">Current Usage</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { key: 'seats', label: 'Team Seats', icon: '👥' },
              { key: 'projects', label: 'Active Projects', icon: '📁' },
              { key: 'aiCredits', label: 'AI Credits', icon: '🤖' },
              { key: 'integrations', label: 'Integrations', icon: '🔗' },
            ].map((item) => {
              const usage = currentPlan.usage[item.key as keyof typeof currentPlan.usage]
              const percent = usage.limit === Infinity ? 0 : (usage.used / usage.limit) * 100
              return (
                <div key={item.key}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="body-sm text-sentriora-muted">{item.label}</span>
                    <span className="font-medium text-sentriora-text">
                      {usage.used}{usage.limit !== Infinity ? ` / ${usage.limit}` : ''}
                    </span>
                  </div>
                  <div className="h-2 bg-sentriora-border rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-500 rounded-full"
                      style={{
                        width: `${Math.min(percent, 100)}%`,
                        backgroundColor: percent > 90 ? '#EF4444' : percent > 70 ? '#F59E0B' : '#00D9A5'
                      }}
                    />
                  </div>
                  {usage.limit !== Infinity && (
                    <p className="mt-1 body-sm text-sentriora-muted">{Math.round(percent)}% used</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Billing Info */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="heading-3 mb-6 flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Method
          </h3>
          <div className="flex items-center gap-4 p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
            <div className="w-12 h-8 rounded bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center text-white font-medium text-sm">
              VISA
            </div>
            <div className="flex-1">
              <p className="font-medium text-sentriora-text">•••• •••• •••• 4242</p>
              <p className="body-sm text-sentriora-muted">Expires 12/2026</p>
            </div>
            <Link to="/dashboard/settings" className="link body-sm">Update</Link>
          </div>
          <p className="mt-4 body-sm text-sentriora-muted">Billing email: {currentPlan.status === 'active' ? 'billing@company.com' : 'N/A'}</p>
        </div>

        <div className="card p-6">
          <h3 className="heading-3 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Billing History
          </h3>
          <div className="space-y-3">
            {[
              { date: '2026-01-15', amount: '$299.00', status: 'paid', desc: 'Professional Plan - January 2026' },
              { date: '2025-12-15', amount: '$299.00', status: 'paid', desc: 'Professional Plan - December 2025' },
              { date: '2025-11-15', amount: '$299.00', status: 'paid', desc: 'Professional Plan - November 2025' },
              { date: '2025-10-15', amount: '$299.00', status: 'paid', desc: 'Professional Plan - October 2025' },
            ].map((invoice, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-sentriora-bg rounded-lg border border-sentriora-border">
                <div>
                  <p className="font-medium text-sentriora-text">{invoice.desc}</p>
                  <p className="body-sm text-sentriora-muted">{new Date(invoice.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sentriora-text">{invoice.amount}</p>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                    invoice.status === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {invoice.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link to="#" className="link body-sm block text-center mt-4">View All Invoices</Link>
        </div>
      </div>

      {/* Plan Comparison */}
      <div className="card p-6">
        <h3 className="heading-3 mb-6">Compare Plans</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-sentriora-border">
                <th className="text-left p-4 font-medium text-sentriora-text">Feature</th>
                {plans.map((plan) => (
                  <th key={plan.name} className={`text-center p-4 font-medium ${plan.highlight ? 'text-sentriora-primary' : 'text-sentriora-text'}`}>
                    <div className={`px-4 py-2 rounded-lg ${plan.highlight ? 'bg-sentriora-primary/10 border border-sentriora-primary/30' : ''}`}>
                      <p className="text-lg font-bold">{plan.name}</p>
                      <p className="text-sm text-sentriora-muted">{plan.price}{plan.period}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                'Team workspaces',
                'Max seats',
                'Projects',
                'AI threat modeling/month',
                'Finding management',
                'Compliance mapping',
                'RBAC & collaboration',
                'AI credits',
                'Custom integrations',
                'Support level',
                'SSO/SAML',
                'Customer-managed keys',
              ].map((feature, i) => (
                <tr key={feature} className={`border-b border-sentriora-border/50 ${i % 2 === 0 ? 'bg-sentriora-bg/50' : ''}`}>
                  <td className="p-4 text-sentriora-text font-medium">{feature}</td>
                  {plans.map((plan) => (
                    <td key={plan.name} className="text-center p-4 text-sentriora-muted">
                      {plan.features.some(f => f.toLowerCase().includes(feature.toLowerCase().split(' ')[0])) ? (
                        <CheckCircle className="w-5 h-5 text-sentriora-primary mx-auto" />
                      ) : (
                        '—'
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cancel Section */}
      <div className="card p-6 border border-red-500/30 bg-red-500/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AlertCircle className="w-6 h-6 text-red-400" />
            <div>
              <h3 className="font-medium text-red-300">Cancel Subscription</h3>
              <p className="body-sm text-sentriora-muted">If you cancel, you'll retain access until the end of your billing period.</p>
            </div>
          </div>
          <button className="btn-ghost text-red-400 hover:bg-red-500/10">Cancel Plan</button>
        </div>
      </div>
    </div>
  )
}
