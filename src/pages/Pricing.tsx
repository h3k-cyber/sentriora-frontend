import { Link } from 'react-router-dom'
import { CheckCircle, Shield, Cpu, Users, FileText, Lock, Database, Globe, Headphones, ArrowRight } from 'lucide-react'

const metisPlans = [
  {
    name: 'Researcher',
    description: 'For independent security researchers and bug bounty hunters.',
    price: '$0',
    period: '/month',
    features: [
      { label: 'Single workspace', included: true },
      { label: 'Up to 5 active projects', included: true },
      { label: 'AI threat modeling (10/month)', included: true },
      { label: 'Finding management & tracking', included: true },
      { label: 'Basic compliance mapping', included: true },
      { label: 'Community support', included: true },
      { label: 'Team collaboration', included: false },
      { label: 'Advanced AI credits', included: false },
      { label: 'Custom integrations', included: false },
      { label: 'Priority support', included: false },
    ],
    cta: 'Join Waitlist',
    highlighted: false,
  },
  {
    name: 'Professional',
    description: 'For professional security teams and consultancies.',
    price: '$299',
    period: '/month',
    features: [
      { label: 'Team workspace (up to 10 seats)', included: true },
      { label: 'Unlimited projects', included: true },
      { label: 'AI threat modeling (500/month)', included: true },
      { label: 'Finding management & tracking', included: true },
      { label: 'Full compliance mapping', included: true },
      { label: 'Team collaboration & RBAC', included: true },
      { label: 'Advanced AI credits', included: true },
      { label: 'Custom integrations (5)', included: true },
      { label: 'Priority email support', included: true },
      { label: 'SSO/SAML', included: false },
    ],
    cta: 'Request Access',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with advanced security programs.',
    price: 'Custom',
    period: '',
    features: [
      { label: 'Unlimited workspaces & seats', included: true },
      { label: 'Unlimited projects', included: true },
      { label: 'Unlimited AI threat modeling', included: true },
      { label: 'Finding management & tracking', included: true },
      { label: 'Custom compliance frameworks', included: true },
      { label: 'Advanced RBAC & audit logs', included: true },
      { label: 'Unlimited AI credits', included: true },
      { label: 'Unlimited custom integrations', included: true },
      { label: '24/7 dedicated support', included: true },
      { label: 'SSO/SAML & SCIM', included: true },
      { label: 'Customer-managed keys', included: true },
      { label: 'On-premise deployment option', included: true },
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

const enterpriseServices = [
  {
    title: 'Point Assessment',
    startingPrice: '$15,000',
    description: 'Single comprehensive assessment of a defined scope.',
    includes: [
      'Scoping workshop',
      'Full manual + automated testing',
      'Executive & technical reports',
      'One retest within 90 days',
      '30-day advisory window',
    ],
  },
  {
    title: 'Continuous Program',
    startingPrice: '$48,000',
    period: '/year',
    description: 'Quarterly assessments with continuous monitoring.',
    includes: [
      '4 manual assessments/year',
      'Monthly automated scanning',
      'Dedicated consultant',
      'Priority SLA (4hr critical)',
      'Trend dashboards & reporting',
      'Year-round advisory access',
    ],
    highlighted: true,
  },
  {
    title: 'Advisory Retainer',
    startingPrice: '$5,000',
    period: '/month',
    description: 'Ongoing security advisory for architecture & incident support.',
    includes: [
      '20 advisory hours/month',
      'Architecture reviews',
      'Threat modeling sessions',
      'Incident response support',
      'Compliance guidance',
      'Executive briefings',
    ],
  },
]

export default function Pricing() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
            Transparent, Predictable Pricing
          </div>
          <h1 className="heading-1 mb-6 animate-slide-up">Simple Pricing for <span className="text-sentriora-primary">Serious Security</span></h1>
          <p className="body-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            No hidden fees. No per-asset surprises. Choose the model that fits your program maturity.
          </p>
        </div>
      </section>

      {/* METIS Pricing */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-4">
              <Cpu className="w-4 h-4" />
              METIS Platform
            </div>
            <h2 className="heading-2 mb-4">AI-Assisted Workspace Pricing</h2>
            <p className="body-lg">Private beta — invitation only. Pricing shown for general availability.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {metisPlans.map((plan, i) => (
              <article key={plan.name} className={`card relative flex flex-col ${plan.highlighted ? 'border-sentriora-primary ring-1 ring-sentriora-primary/50' : ''} animate-slide-up`} style={{ animationDelay: `${i * 100}ms` }}>
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-sentriora-primary text-sentriora-bg text-sm font-medium rounded-full">
                    Recommended
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="heading-3 mb-2">{plan.name}</h3>
                  <p className="body-sm">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-sentriora-text">{plan.price}</span>
                  <span className="text-sentriora-muted">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 body-sm">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${feature.included ? 'text-sentriora-primary' : 'text-sentriora-border'}`} />
                      <span className={feature.included ? 'text-sentriora-text' : 'text-sentriora-muted line-through'}>{feature.label}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/request-access" className={`btn w-full ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}>
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
          <p className="text-center body-sm mt-8">
            METIS is in private beta. <Link to="/request-access" className="link">Request an invitation</Link> to evaluate the platform.
          </p>
        </div>
      </section>

      {/* Enterprise Pricing */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sentriora-secondary/10 text-sentriora-secondary text-sm font-medium mb-4">
              <Shield className="w-4 h-4" />
              Sentriora Enterprise
            </div>
            <h2 className="heading-2 mb-4">Security Services Pricing</h2>
            <p className="body-lg">Engagement-based pricing with defined scope and deliverables.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {enterpriseServices.map((service, i) => (
              <article key={service.title} className={`card relative flex flex-col ${service.highlighted ? 'border-sentriora-primary ring-1 ring-sentriora-primary/50' : ''} animate-slide-up`} style={{ animationDelay: `${i * 100}ms` }}>
                {service.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-sentriora-primary text-sentriora-bg text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="heading-3 mb-2">{service.title}</h3>
                  <p className="body-sm">{service.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-sentriora-text">{service.startingPrice}</span>
                  <span className="text-sentriora-muted">{service.period || '/engagement'}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {service.includes.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-3 body-sm">
                      <CheckCircle className="w-5 h-5 text-sentriora-primary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn w-full ${service.highlighted ? 'btn-primary' : 'btn-secondary'}`}>
                  {service.highlighted ? 'Build Program' : 'Discuss Scope'}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Common Questions</h2>
          </div>
          <dl className="space-y-6">
            {[
              { q: 'Can I try METIS before committing?', a: 'Yes. Private beta participants get full access during the evaluation period. Request an invitation to join.' },
              { q: 'Are there per-asset or per-scan fees?', a: 'No. METIS pricing is seat-based with generous AI credit allowances. Enterprise services are scoped per engagement.' },
              { q: 'What payment methods do you accept?', a: 'We accept credit cards, ACH/wire transfers, and purchase orders for annual commitments.' },
              { q: 'Can I change plans later?', a: 'Yes. You can upgrade or downgrade at any time. Changes take effect at the next billing cycle.' },
              { q: 'Do you offer discounts for non-profits or educational institutions?', a: 'Yes. We offer a 50% discount for qualified non-profits and academic security research programs. Contact us for details.' },
              { q: 'What is your refund policy?', a: 'Monthly METIS subscriptions can be cancelled anytime with no refund for partial months. Enterprise engagements are refundable minus incurred costs up to the start of testing.' },
            ].map((faq, i) => (
              <div key={i} className="card">
                <dt className="font-medium text-sentriora-text mb-2">{faq.q}</dt>
                <dd className="body">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Ready to Get Started?</h2>
          <p className="body-lg mb-10">
            Whether you're evaluating METIS or scoping an enterprise engagement,
            the first step is a conversation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/request-access" className="btn-primary">
              Request METIS Access
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Discuss Enterprise Services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
