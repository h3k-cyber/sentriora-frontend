import { Link } from 'react-router-dom'
import { Shield, Cpu, Zap, Lock, Users, FileText, ArrowRight, CheckCircle, BarChart3, GitBranch, Search, ShieldCheck } from 'lucide-react'

const capabilities = [
  {
    icon: Search,
    title: 'Automated Asset Discovery',
    description: 'Continuous enumeration of web assets, APIs, subdomains, and cloud resources with change detection.',
  },
  {
    icon: Cpu,
    title: 'AI Threat Modeling',
    description: 'Automated attack path analysis using application context, data flows, and trust boundaries.',
  },
  {
    icon: ShieldCheck,
    title: 'Vulnerability Prioritization',
    description: 'Context-aware scoring combining CVSS, exploitability, business impact, and compensating controls.',
  },
  {
    icon: GitBranch,
    title: 'Finding Lifecycle Management',
    description: 'End-to-end tracking from discovery through remediation with evidence preservation and audit trails.',
  },
  {
    icon: BarChart3,
    title: 'Compliance Mapping',
    description: 'Automatic mapping of findings to SOC 2, ISO 27001, PCI DSS, GDPR, and custom frameworks.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Role-based workspaces, shared investigations, threaded discussions, and integrated ticketing.',
  },
]

const workflowSteps = [
  { step: '01', title: 'Connect', description: 'Integrate your repositories, cloud accounts, and scanning tools via secure connectors.' },
  { step: '02', title: 'Discover', description: 'METIS maps your attack surface — applications, APIs, infrastructure, and data flows.' },
  { step: '03', title: 'Analyze', description: 'AI-assisted threat modeling identifies attack paths and prioritizes based on your context.' },
  { step: '04', title: 'Remediate', description: 'Track fixes through verification with automated regression testing and evidence collection.' },
  { step: '05', title: 'Report', description: 'Generate cryptographically signed reports for auditors, leadership, and customers.' },
]

export default function Metis() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
              <Shield className="w-4 h-4" />
              Private Beta — Invitation Only
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">
              METIS — <span className="text-sentriora-primary">AI-Assisted</span> Cybersecurity Workspace
            </h1>
            <p className="body-lg mb-10 max-w-2xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              An independent workspace for security teams to conduct assessments, manage findings,
              and collaborate on remediation — all augmented by AI that understands your context.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-start gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link to="/request-access" className="btn-primary">
                Request Private Beta Access
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary">
                View Pricing Tiers
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sentriora-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sentriora-secondary/5 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Core Capabilities</h2>
            <p className="body-lg">Purpose-built for modern security operations — not a repurposed ticketing tool.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <article key={cap.title} className="card group animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-lg bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mb-4 group-hover:bg-sentriora-primary group-hover:text-sentriora-bg transition-colors">
                  <cap.icon className="w-6 h-6" />
                </div>
                <h3 className="heading-3 mb-2">{cap.title}</h3>
                <p className="body">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">How It Works</h2>
            <p className="body-lg">Five steps from connection to verified remediation.</p>
          </div>
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-10 left-1/2 w-0.5 h-full bg-sentriora-border -translate-x-1/2" />
            <div className="space-y-12">
              {workflowSteps.map((step, i) => (
                <div key={step.step} className="relative flex lg:flex-row items-start gap-8 animate-slide-up" style={{ animationDelay: `${i * 150}ms` }}>
                  <div className="flex-shrink-0 w-20 h-20 lg:w-20 lg:h-20 rounded-xl bg-sentriora-surface border border-sentriora-border flex items-center justify-center text-sentriora-primary font-bold text-xl z-10">
                    {step.step}
                  </div>
                  <div className="flex-1 lg:w-1/2 lg:pr-12 text-right lg:text-left">
                    <h3 className="heading-3 mb-2">{step.title}</h3>
                    <p className="body">{step.description}</p>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className="hidden lg:block lg:w-1/2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Security by Design</h2>
            <p className="body-lg">Zero-trust architecture with end-to-end encryption and granular access controls.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Lock, title: 'End-to-End Encryption', desc: 'All data encrypted at rest (AES-256) and in transit (TLS 1.3). Customer-managed keys supported.' },
              { icon: Shield, title: 'Granular RBAC', desc: 'Role-based access control at workspace, project, and finding levels with custom permission sets.' },
              { icon: FileText, title: 'Audit Trails', desc: 'Immutable audit logs for all actions with cryptographic verification and tamper evidence.' },
            ].map((item, i) => (
              <article key={item.title} className="card text-center animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-3 mb-2">{item.title}</h3>
                <p className="body">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Join the Private Beta</h2>
          <p className="body-lg mb-10">
            METIS is currently in private beta with invitation-only access.
            Request an invitation to begin evaluating the platform.
          </p>
          <Link to="/request-access" className="btn-primary inline-flex">
            Request Access
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
