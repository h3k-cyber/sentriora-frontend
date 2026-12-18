import { Shield, Users, Target, Lightbulb, BookOpen, Globe, CheckCircle } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Evidence Over Hype',
    description: 'We demonstrate impact with reproducible evidence, not marketing claims. Every finding includes validation steps.',
  },
  {
    icon: Lightbulb,
    title: 'Depth Over Breadth',
    description: 'We focus on meaningful security improvements, not checklist compliance. Root cause analysis over surface-level scanning.',
  },
  {
    icon: BookOpen,
    title: 'Transparency By Default',
    description: 'Open methodology, clear pricing, honest limitations. We earn trust through candor, not certifications.',
  },
  {
    icon: Globe,
    title: 'Security As A Public Good',
    description: 'We publish research, share tooling, and contribute to the community. Better security for everyone raises the bar.',
  },
]

const team = [
  { name: 'Dr. Sarah Chen', role: 'Founder & CEO', background: 'Former Principal Security Researcher at Google Project Zero. PhD in Computer Science, MIT. 15+ years vulnerability research.' },
  { name: 'Marcus Webb', role: 'Founder & CTO', background: 'Ex-Staff Engineer at Cloudflare. Built detection systems for 25M+ Internet properties. Open source contributor.' },
  { name: 'Priya Sharma', role: 'Head of Research', background: 'Former Senior Consultant at NCC Group. Specializes in business logic flaws and cryptographic implementations.' },
  { name: 'James Okafor', role: 'Head of Engineering', background: 'Ex-Principal Engineer at Datadog. Distributed systems, observability, and secure platform architecture.' },
]

const milestones = [
  { year: '2024', title: 'Company Founded', description: 'Sentriora incorporated with mission to modernize security assessment tooling and services.' },
  { year: '2024', title: 'METIS Alpha', description: 'Private alpha released to 15 design partners — security consultancies and internal AppSec teams.' },
  { year: '2025', title: 'Enterprise Launch', description: 'Sentriora Enterprise division begins engagements with first enterprise customers.' },
  { year: '2025', title: 'METIS Private Beta', description: 'Expanded beta program with 50+ organizations. AI-assisted threat modeling reaches GA parity.' },
  { year: '2026', title: 'General Availability', description: 'METIS reaches general availability. SOC 2 Type II certification achieved.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
              <Shield className="w-4 h-4" />
              Not a Generic Startup Template
            </div>
            <h1 className="heading-1 mb-6 animate-slide-up">Building <span className="text-sentriora-primary">Better Security</span> Tooling</h1>
            <p className="body-lg mb-10 max-w-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              Sentriora was founded by security practitioners who were frustrated with the state of
              assessment tooling — either bloated enterprise platforms or fragmented open-source tools.
              We're building what we wished existed.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Our Mission</h2>
              <div className="space-y-4 body-lg">
                <p>
                  Security assessments today are slow, inconsistent, and often theoretical.
                  Organizations spend weeks coordinating scopes, only to receive reports filled with
                  theoretical findings that don't demonstrate real risk.
                </p>
                <p>
                  We believe AI can eliminate the drudgery — asset enumeration, boilerplate reporting,
                  compliance mapping — so human experts focus on what matters: understanding business
                  impact, validating exploitability, and guiding remediation.
                </p>
                <p>
                  Our two divisions serve this mission from different angles: METIS empowers
                  security teams with AI-augmented tooling. Sentriora Enterprise delivers expert
                  assessments with verifiable evidence.
                </p>
              </div>
            </div>
            <div className="card p-8 lg:p-12">
              <h3 className="heading-3 mb-6">What We Don't Do</h3>
              <ul className="space-y-4">
                {[
                  'Sell theoretical vulnerabilities without evidence',
                  'Use "AI" as marketing for basic pattern matching',
                  'Lock customers into proprietary formats',
                  'Rotate junior analysts on critical engagements',
                  'Upsell remediation services (conflict of interest)',
                  'Hide methodology behind NDAs',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 body">
                    <svg className="w-5 h-5 text-sentriora-primary flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Operating Principles</h2>
            <p className="body-lg">The principles that guide every product and engagement decision.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <article key={value.title} className="card text-center animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-3 mb-2">{value.title}</h3>
                <p className="body">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Leadership Team</h2>
            <p className="body-lg">Experienced practitioners who've operated at scale.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {team.map((member, i) => (
              <article key={member.name} className="card p-6 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-sentriora-primary/10 text-sentriora-primary flex items-center justify-center flex-shrink-0 text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="heading-3 mb-1">{member.name}</h3>
                    <p className="text-sentriora-primary font-medium mb-3">{member.role}</p>
                    <p className="body-sm">{member.background}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Our Journey</h2>
            <p className="body-lg">From founding to general availability.</p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-sentriora-border" />
            {milestones.map((milestone, i) => (
              <div key={milestone.year} className="relative pl-20 pb-12 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="absolute left-0 top-1 w-16 h-16 rounded-full bg-sentriora-bg border-4 border-sentriora-primary flex items-center justify-center text-sentriora-primary font-bold text-xl">
                  {milestone.year}
                </div>
                <h3 className="heading-3 mb-1">{milestone.title}</h3>
                <p className="body">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Join Us</h2>
          <p className="body-lg mb-10">
            We're hiring security researchers, engineers, and consultants who share our values.
            Check our careers page or reach out directly.
          </p>
          <a href="/contact" className="btn-secondary inline-flex">
            View Open Roles
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  )
}

import { ArrowRight } from 'lucide-react'
