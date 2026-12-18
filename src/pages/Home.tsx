import { Link } from 'react-router-dom'
import { Shield, ArrowRight, CheckCircle, Cpu, Zap, Users, Lock, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Cpu,
    title: 'AI-Assisted Analysis',
    description: 'METIS leverages advanced AI to automate threat modeling, vulnerability prioritization, and remediation guidance.',
  },
  {
    icon: Zap,
    title: 'Real-Time Intelligence',
    description: 'Continuous security posture monitoring with automated asset discovery and attack surface mapping.',
  },
  {
    icon: Lock,
    title: 'Enterprise-Grade Security',
    description: 'Built with zero-trust architecture, end-to-end encryption, and granular access controls.',
  },
  {
    icon: BarChart3,
    title: 'Verifiable Reports',
    description: 'Cryptographically signed security assessments with audit trails for compliance requirements.',
  },
  {
    icon: Users,
    title: 'Collaborative Workspace',
    description: 'Team-based workflows with role-based permissions, shared findings, and integrated ticketing.',
  },
  {
    icon: CheckCircle,
    title: 'Continuous Validation',
    description: 'Automated regression testing for security fixes with evidence-based verification.',
  },
]

const stats = [
  { value: '99.2%', label: 'Vulnerability Detection Rate' },
  { value: '< 4hr', label: 'Mean Time to Triage' },
  { value: '40%+', label: 'Reduction in False Positives' },
  { value: 'SOC 2', label: 'Compliance Ready' },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sentriora-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sentriora-primary"></span>
              </span>
              Private Beta — Invitation Only
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">
              Cybersecurity, <span className="text-sentriora-primary">Augmented</span>
            </h1>
            <p className="body-lg mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
              SENTRIORA delivers two divisions: METIS — an AI-assisted cybersecurity workspace for security teams,
              and Sentriora Enterprise — expert security assessments and continuous posture management.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link to="/request-access" className="btn-primary w-full sm:w-auto">
                Request METIS Access
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/enterprise" className="btn-secondary w-full sm:w-auto">
                Explore Enterprise Services
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={stat.label} className="card text-center animate-slide-up" style={{ animationDelay: `${300 + i * 100}ms` }}>
                <div className="text-3xl md:text-4xl font-bold text-sentriora-primary mb-1">{stat.value}</div>
                <div className="body-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sentriora-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sentriora-secondary/5 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Built for Security Professionals</h2>
            <p className="body-lg">Every feature designed to reduce noise, accelerate investigation, and improve remediation velocity.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <article key={feature.title} className="card group animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-lg bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mb-4 group-hover:bg-sentriora-primary group-hover:text-sentriora-bg transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="heading-3 mb-2">{feature.title}</h3>
                <p className="body">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* METIS */}
            <div className="card p-8 lg:p-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-6">
                METIS Division
              </div>
              <h2 className="heading-2 mb-4">AI-Assisted Cybersecurity Workspace</h2>
              <p className="body-lg mb-6">
                METIS is an independent workspace for security teams to conduct assessments, manage findings,
                and collaborate on remediation — all augmented by AI that understands your context.
              </p>
              <ul className="space-y-3 mb-8">
                {['Automated threat modeling & attack path analysis', 'AI-powered vulnerability prioritization', 'Collaborative finding management with evidence', 'Integrated remediation tracking & verification', 'Custom workflows & compliance mappings'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 body">
                    <CheckCircle className="w-5 h-5 text-sentriora-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/metis" className="btn-primary">
                Learn More About METIS
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Enterprise */}
            <div className="card p-8 lg:p-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sentriora-secondary/10 text-sentriora-secondary text-sm font-medium mb-6">
                Enterprise Division
              </div>
              <h2 className="heading-2 mb-4">Expert Security Services</h2>
              <p className="body-lg mb-6">
                Sentriora Enterprise provides hands-on security assessments, continuous posture reviews,
                and verifiable reports for organizations that need credible security validation.
              </p>
              <ul className="space-y-3 mb-8">
                {['Comprehensive web application assessments', 'API & microservices security reviews', 'Cloud infrastructure configuration audits', 'Continuous security posture monitoring', 'Executive & technical reporting'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 body">
                    <CheckCircle className="w-5 h-5 text-sentriora-secondary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/enterprise" className="btn-secondary">
                Explore Enterprise Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Ready to Strengthen Your Security Posture?</h2>
          <p className="body-lg mb-10">
            Join the private beta for METIS or engage our enterprise security team.
            Both paths start with a conversation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/request-access" className="btn-primary w-full sm:w-auto">
              Request METIS Access
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="btn-secondary w-full sm:w-auto">
              Contact Enterprise Team
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
