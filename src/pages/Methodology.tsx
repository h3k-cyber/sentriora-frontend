import { Shield, Search, Target, Bug, CheckCircle, FileText, RefreshCw, Lock, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const phases = [
  {
    number: '01',
    title: 'Scope & Rules of Engagement',
    icon: Target,
    color: 'sentriora-primary',
    details: [
      'Collaborative scoping workshop with stakeholders',
      'Asset inventory validation and prioritization',
      'Testing boundaries, exclusions, and constraints definition',
      'Communication protocols and escalation paths',
      'Legal agreements, NDAs, and authorization letters',
      'Timeline, milestones, and resource allocation',
    ],
    deliverables: ['Signed Rules of Engagement', 'Asset Inventory', 'Scope Document', 'Communication Plan'],
  },
  {
    number: '02',
    title: 'Reconnaissance & Attack Surface Mapping',
    icon: Search,
    color: 'sentriora-secondary',
    details: [
      'Passive OSINT: certificates, DNS, search engines, code repositories',
      'Active enumeration: subdomains, directories, APIs, technologies',
      'Cloud asset discovery across AWS, GCP, Azure',
      'Third-party and supply chain dependency mapping',
      'Network topology and trust boundary identification',
      'Change detection setup for continuous monitoring',
    ],
    deliverables: ['Attack Surface Map', 'Technology Stack Profile', 'Asset Inventory v2', 'Monitoring Baseline'],
  },
  {
    number: '03',
    title: 'Vulnerability Identification',
    icon: Bug,
    color: 'sentriora-primary',
    details: [
      'Automated scanning with custom profiles per technology',
      'Manual testing: authentication, authorization, session management',
      'Business logic analysis: workflows, state transitions, race conditions',
      'API security: schema validation, authz, rate limiting, mass assignment',
      'Client-side: DOM XSS, prototype pollution, insecure storage',
      'Infrastructure: cloud misconfigs, container escapes, CI/CD issues',
    ],
    deliverables: ['Raw Findings Log', 'Preliminary Risk Ratings', 'Evidence Artifacts'],
  },
  {
    number: '04',
    title: 'Exploitation & Impact Validation',
    icon: Lock,
    color: 'sentriora-secondary',
    details: [
      'Controlled exploitation in isolated environments',
      'Impact demonstration: data access, privilege escalation, persistence',
      'Chaining vulnerabilities for higher impact demonstration',
      'Business impact quantification (not just CVSS)',
      'Compensating control effectiveness evaluation',
      'False positive elimination through validation',
    ],
    deliverables: ['Validated Findings with PoC', 'Impact Assessments', 'Attack Chains', 'Risk Ratings'],
  },
  {
    number: '05',
    title: 'Reporting & Remediation Guidance',
    icon: FileText,
    color: 'sentriora-primary',
    details: [
      'Executive summary: business risk, strategic recommendations',
      'Technical findings: reproduction steps, evidence, root cause',
      'Remediation guidance: specific fixes, not generic advice',
      'Prioritization matrix: risk, effort, dependencies',
      'Compliance mapping: SOC 2, ISO 27001, PCI DSS, GDPR',
      'Cryptographically signed report with audit trail',
    ],
    deliverables: ['Executive Report', 'Technical Report', 'Remediation Tracker', 'Compliance Matrix'],
  },
  {
    number: '06',
    title: 'Verification & Continuous Assurance',
    icon: RefreshCw,
    color: 'sentriora-secondary',
    details: [
      'Retesting of remediated findings within agreed SLA',
      'Regression testing to prevent reintroduction',
      'Verification report with updated risk ratings',
      'Continuous monitoring: automated scans + quarterly manual',
      'Trend analysis: vulnerability classes, remediation velocity',
      'Annual program review and scope adjustment',
    ],
    deliverables: ['Verification Report', 'Updated Risk Register', 'Trend Dashboard', 'Program Review'],
  },
]

const principles = [
  { title: 'Evidence-Based', desc: 'Every finding must be reproducible with documented steps and artifacts. No theoretical vulnerabilities.' },
  { title: 'Impact-Focused', desc: 'Risk ratings reflect demonstrated business impact, not just CVSS scores. Context matters more than severity labels.' },
  { title: 'No Conflicts of Interest', desc: 'We do not sell remediation tools, managed services, or consulting that creates perverse incentives.' },
  { title: 'Transparent Methodology', desc: 'Our complete methodology is published. Customers know exactly what we test and how we test it.' },
  { title: 'Verification Required', desc: 'An assessment is not complete until fixes are verified. Retesting is included, not upsold.' },
  { title: 'Continuous, Not Point-in-Time', desc: 'Security posture changes. Our default model includes ongoing monitoring and quarterly deep-dives.' },
]

const differentiators = [
  { title: 'Cryptographic Report Signing', desc: 'All reports are cryptographically signed with immutable audit trails. Verifiable by auditors and stakeholders.' },
  { title: 'Dedicated Senior Consultants', desc: 'Consistent team throughout engagement. No junior analyst rotation. The person who finds it helps you fix it.' },
  { title: 'SLA-Backed Response', desc: 'Critical findings: 4-hour notification. High findings: 24-hour. Defined in contract, not best effort.' },
  { title: 'METIS Platform Integration', desc: 'Findings tracked in METIS with automated verification, compliance mapping, and collaboration tooling.' },
  { title: 'Open Tooling', desc: 'Our scanning profiles, checklists, and scope parsers are open source. No vendor lock-in.' },
  { title: 'Research-Backed', desc: 'Methodology informed by published research on vulnerability patterns, cloud misconfigurations, and business logic flaws.' },
]

export default function Methodology() {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
              <Shield className="w-4 h-4" />
              Published Methodology v2.1
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">Assessment <span className="text-sentriora-primary">Methodology</span></h1>
            <p className="body-lg mb-10 max-w-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              Our complete, published methodology for security assessments. Transparent, repeatable,
              and evidence-based — so you know exactly what you're getting.
            </p>
            <a href="#phases" className="btn-secondary inline-flex">
              Explore Phases
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Core Principles</h2>
            <p className="body-lg">Every engagement follows these principles — non-negotiable.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, i) => (
              <article key={principle.title} className="card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <h3 className="heading-3 mb-2">{principle.title}</h3>
                <p className="body">{principle.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Phases */}
      <section id="phases" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Six Phases</h2>
            <p className="body-lg">Structured, repeatable, and complete. Click any phase to expand.</p>
          </div>
          <div className="space-y-6">
            {phases.map((phase, i) => (
              <article key={phase.number} className="card overflow-hidden animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <button
                  onClick={() => setExpandedPhase(expandedPhase === phase.number ? null : phase.number)}
                  className="w-full flex items-center gap-6 p-6 text-left hover:bg-sentriora-surface-hover transition-colors"
                  aria-expanded={expandedPhase === phase.number}
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center font-bold text-2xl">
                    {phase.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <phase.icon className={`w-5 h-5 text-${phase.color}`} />
                      <h3 className="heading-3">{phase.title}</h3>
                    </div>
                    <p className="body-sm text-sentriora-muted">
                      {phase.details.length} key activities · {phase.deliverables.length} standard deliverables
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sentriora-muted">
                    {expandedPhase === phase.number ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>
                {expandedPhase === phase.number && (
                  <div className="border-t border-sentriora-border px-6 pb-6 animate-fade-in">
                    <div className="grid md:grid-cols-2 gap-8 mt-4">
                      <div>
                        <h4 className="font-medium text-sentriora-text mb-3">Key Activities</h4>
                        <ul className="space-y-2">
                          {phase.details.map((detail, di) => (
                            <li key={di} className="flex items-start gap-2 body-sm">
                              <CheckCircle className="w-4 h-4 text-sentriora-primary flex-shrink-0 mt-0.5" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-sentriora-text mb-3">Standard Deliverables</h4>
                        <ul className="space-y-2">
                          {phase.deliverables.map((deliverable, di) => (
                            <li key={di} className="flex items-center gap-2 body-sm text-sentriora-muted">
                              <FileText className="w-4 h-4 flex-shrink-0" />
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">What Makes Our Approach Different</h2>
            <p className="body-lg">Six concrete differences that affect assessment quality.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((diff, i) => (
              <article key={diff.title} className="card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <h3 className="heading-3 mb-2">{diff.title}</h3>
                <p className="body">{diff.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Examples */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Example Scope Definitions</h2>
            <p className="body-lg">Real-world scoping patterns for different engagement types.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Web Application',
                scope: ['https://app.example.com', 'https://api.example.com/v1/*', 'https://admin.example.com'],
                exclusions: ['https://blog.example.com', 'https://status.example.com'],
                notes: 'Includes all subdomains under app.*; excludes marketing properties',
              },
              {
                title: 'Cloud Infrastructure',
                scope: ['AWS Account: 123456789012 (prod)', 'AWS Account: 123456789013 (staging)', 'GCP Project: example-prod-123'],
                exclusions: ['Shared services account', 'Third-party SaaS integrations'],
                notes: 'IAM, networking, storage, compute, managed services; no customer data access',
              },
              {
                title: 'API Ecosystem',
                scope: ['https://api.example.com', 'https://partner-api.example.com', 'GraphQL: https://graphql.example.com'],
                exclusions: ['Internal admin APIs (10.0.0.0/8)', 'Deprecated v1 endpoints'],
                notes: 'REST, GraphQL, gRPC; authz testing priority; rate limit validation included',
              },
            ].map((example, i) => (
              <article key={example.title} className="card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <h3 className="heading-3 mb-4">{example.title}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sentriora-text mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-sentriora-primary" />
                      In Scope
                    </h4>
                    <ul className="space-y-1 font-mono text-sm bg-sentriora-bg rounded-lg p-4">
                      {example.scope.map((s, si) => (
                        <li key={si} className="text-sentriora-text">{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-sentriora-text mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4 text-sentriora-muted" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
                      Exclusions
                    </h4>
                    <ul className="space-y-1 font-mono text-sm bg-sentriora-bg rounded-lg p-4">
                      {example.exclusions.map((e, ei) => (
                        <li key={ei} className="text-sentriora-muted">{e}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-sentriora-border">
                    <p className="body-sm text-sentriora-muted"><strong>Notes:</strong> {example.notes}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Ready to Scope an Engagement?</h2>
          <p className="body-lg mb-10">
            Every assessment starts with a collaborative scoping workshop. No commitment required.
          </p>
          <a href="/contact" className="btn-secondary inline-flex">
            Schedule Scoping Workshop
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  )
}
