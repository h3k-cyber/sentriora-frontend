import { Link } from 'react-router-dom'
import { Shield, ArrowRight, CheckCircle, Target, FileText, RefreshCw, Users, Clock, Search, Cloud, Code, Database } from 'lucide-react'

const services = [
  {
    icon: Search,
    title: 'Web Application Assessment',
    description: 'Comprehensive manual and automated testing of web applications covering OWASP Top 10, business logic flaws, and authentication/authorization bypasses.',
    deliverables: ['Executive summary', 'Technical findings with evidence', 'Remediation guidance', 'Retest verification'],
  },
  {
    icon: Code,
    title: 'API & Microservices Review',
    description: 'Security assessment of REST, GraphQL, and gRPC APIs including schema analysis, authorization testing, and rate limiting validation.',
    deliverables: ['API inventory', 'Authorization matrix', 'Vulnerability findings', 'Contract testing recommendations'],
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure Audit',
    description: 'Configuration review of AWS, GCP, or Azure environments covering IAM, networking, storage, and managed services.',
    deliverables: ['Resource inventory', 'Misconfiguration findings', 'Compliance gap analysis', 'Hardening recommendations'],
  },
  {
    icon: Database,
    title: 'Continuous Posture Monitoring',
    description: 'Ongoing automated scanning with quarterly manual reviews, drift detection, and trend analysis for continuous assurance.',
    deliverables: ['Monthly automated reports', 'Quarterly deep-dive assessments', 'Trend dashboards', 'SLA-backed response times'],
  },
]

const methodologySteps = [
  { number: '01', title: 'Scope & Rules of Engagement', description: 'Collaborative scoping to define assets, boundaries, testing windows, and communication protocols.' },
  { number: '02', title: 'Reconnaissance & Mapping', description: 'Passive and active enumeration to build a complete picture of the attack surface.' },
  { number: '03', title: 'Vulnerability Identification', description: 'Manual and automated testing tailored to the technology stack and business context.' },
  { number: '04', title: 'Exploitation & Impact Validation', description: 'Controlled exploitation to demonstrate real-world impact — never theoretical.' },
  { number: '05', title: 'Reporting & Remediation Support', description: 'Executive and technical reports with prioritized remediation guidance and retest coordination.' },
  { number: '06', title: 'Verification & Attestation', description: 'Retesting of fixes with cryptographically signed verification reports for compliance.' },
]

const differentiators = [
  { icon: Target, title: 'Evidence-Based Findings', desc: 'Every finding includes reproducible steps, evidence artifacts, and impact demonstration — no theoretical vulnerabilities.' },
  { icon: FileText, title: 'Verifiable Reports', desc: 'Cryptographically signed assessment reports with immutable audit trails for auditors and stakeholders.' },
  { icon: RefreshCw, title: 'Continuous Engagement', desc: 'Not point-in-time. Quarterly reviews, automated monitoring, and year-round advisory access.' },
  { icon: Users, title: 'Dedicated Team', desc: 'Consistent senior consultants who learn your environment — no junior analyst rotation.' },
  { icon: Clock, title: 'SLA-Backed Response', desc: 'Defined response times for critical findings with 24/7 escalation for active incidents.' },
  { icon: Shield, title: 'No Conflicts of Interest', desc: 'We do not sell remediation tools or managed services — our only incentive is your security improvement.' },
]

export default function Enterprise() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-secondary/10 text-sentriora-secondary text-sm font-medium mb-8 animate-fade-in">
              <Shield className="w-4 h-4" />
              Sentriora Enterprise Division
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">
              Expert Security <span className="text-sentriora-secondary">Assessments</span> & Continuous Posture
            </h1>
            <p className="body-lg mb-10 max-w-2xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              Hands-on security assessments, ongoing posture reviews, and verifiable reports for organizations
              that need credible security validation — not compliance checkboxes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-start gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link to="/contact" className="btn-secondary">
                Engage Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/methodology" className="btn-ghost">
                View Methodology
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sentriora-secondary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sentriora-primary/5 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Assessment Services</h2>
            <p className="body-lg">Tailored engagements for your technology stack and risk profile.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <article key={service.title} className="card p-8 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-lg bg-sentriora-secondary/10 text-sentriora-secondary flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="heading-3 mb-3">{service.title}</h3>
                <p className="body mb-6">{service.description}</p>
                <div className="border-t border-sentriora-border pt-6">
                  <h4 className="font-medium text-sentriora-text mb-3">Standard Deliverables</h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((d, di) => (
                      <li key={di} className="flex items-center gap-2 body-sm">
                        <CheckCircle className="w-4 h-4 text-sentriora-primary flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Our Methodology</h2>
            <p className="body-lg">A structured, repeatable process that produces consistent, verifiable results.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologySteps.map((step, i) => (
              <article key={step.number} className="card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-sentriora-primary font-bold text-xl mb-4">{step.number}</div>
                <h3 className="heading-3 mb-2">{step.title}</h3>
                <p className="body">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/methodology" className="btn-secondary">
              View Detailed Methodology
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Why Sentriora Enterprise</h2>
            <p className="body-lg">Different by design — aligned incentives, evidence-based, continuous.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((diff, i) => (
              <article key={diff.title} className="card text-center animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-sentriora-secondary/10 text-sentriora-secondary flex items-center justify-center mx-auto mb-4">
                  <diff.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-3 mb-2">{diff.title}</h3>
                <p className="body">{diff.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Engagement Models</h2>
            <p className="body-lg">Flexible structures to match your security program maturity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Point Assessment',
                description: 'Single deep-dive assessment of a specific application, API, or infrastructure.',
                features: ['Defined scope & timeline', 'Comprehensive report', 'One retest included', '30-day advisory window'],
                cta: 'Start Assessment',
              },
              {
                title: 'Continuous Program',
                description: 'Quarterly manual reviews with continuous automated monitoring and year-round advisory.',
                features: ['4 manual assessments/year', 'Monthly automated scans', 'Dedicated consultant', 'Priority SLA'],
                cta: 'Build Program',
                highlighted: true,
              },
              {
                title: 'Advisory Retainer',
                description: 'Ongoing security advisory access for architecture reviews, threat modeling, and incident support.',
                features: ['Monthly advisory hours', 'Architecture reviews', 'Incident response support', 'Compliance guidance'],
                cta: 'Engage Advisor',
              },
            ].map((model, i) => (
              <article key={model.title} className={`card relative ${model.highlighted ? 'border-sentriora-primary ring-1 ring-sentriora-primary/50' : ''} animate-slide-up`} style={{ animationDelay: `${i * 100}ms` }}>
                {model.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-sentriora-primary text-sentriora-bg text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="heading-3 mb-2">{model.title}</h3>
                <p className="body mb-6">{model.description}</p>
                <ul className="space-y-3 mb-8">
                  {model.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2 body-sm">
                      <CheckCircle className="w-4 h-4 text-sentriora-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn ${model.highlighted ? 'btn-primary' : 'btn-secondary'} w-full`}>
                  {model.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Discuss Your Security Program</h2>
          <p className="body-lg mb-10">
            Every engagement starts with a scoping conversation. No commitment, no sales pressure —
            just a technical discussion about your objectives.
          </p>
          <Link to="/contact" className="btn-secondary inline-flex">
            Schedule Scoping Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
