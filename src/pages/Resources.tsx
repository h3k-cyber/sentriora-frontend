import { Link } from 'react-router-dom'
import { FileText, BookOpen, Code, Video, ExternalLink, ArrowRight, Shield, Search, Zap, Lock } from 'lucide-react'

const categories = [
  { id: 'all', label: 'All Resources', icon: null },
  { id: 'research', label: 'Security Research', icon: Search },
  { id: 'methodology', label: 'Methodology', icon: BookOpen },
  { id: 'tools', label: 'Tools & Code', icon: Code },
  { id: 'webinars', label: 'Webinars & Talks', icon: Video },
]

const resources = [
  {
    id: '1',
    category: 'research',
    title: 'Automated Threat Modeling with LLMs: A Practical Evaluation',
    description: 'An empirical study of 500+ real-world applications comparing LLM-generated threat models against expert human analysis. Includes methodology, results, and failure modes.',
    type: 'Whitepaper',
    readTime: '24 min read',
    date: '2026-01-15',
    featured: true,
    link: '#',
  },
  {
    id: '2',
    category: 'methodology',
    title: 'The Sentriora Assessment Methodology v2.1',
    description: 'Our complete assessment methodology including scoping, reconnaissance, vulnerability identification, exploitation validation, reporting, and verification phases.',
    type: 'Methodology Guide',
    readTime: '18 min read',
    date: '2026-01-10',
    featured: false,
    link: '/methodology',
  },
  {
    id: '3',
    category: 'tools',
    title: 'metis-cli: Command-Line Interface for METIS',
    description: 'Open-source CLI for interacting with METIS workspaces — create projects, import findings, export reports, and automate workflows. Written in Go.',
    type: 'Open Source Tool',
    readTime: '8 min read',
    date: '2026-01-08',
    featured: false,
    link: 'https://github.com/sentriora/metis-cli',
    external: true,
  },
  {
    id: '4',
    category: 'research',
    title: 'Business Logic Vulnerability Patterns in Modern SaaS',
    description: 'Analysis of 200+ disclosed business logic vulnerabilities across 50 SaaS platforms. Categorization framework with detection strategies for each pattern.',
    type: 'Research Paper',
    readTime: '32 min read',
    date: '2025-12-20',
    featured: true,
    link: '#',
  },
  {
    id: '5',
    category: 'webinars',
    title: 'From Finding to Fix: Closing the Remediation Loop',
    description: 'Live session demonstrating METIS finding lifecycle — discovery, triage, collaboration, remediation tracking, and automated verification.',
    type: 'Webinar Recording',
    readTime: '45 min watch',
    date: '2025-12-15',
    featured: false,
    link: '#',
  },
  {
    id: '6',
    category: 'methodology',
    title: 'API Security Testing Checklist',
    description: 'Comprehensive checklist for REST, GraphQL, and gRPC API assessments. Covers authentication, authorization, rate limiting, schema validation, and business logic.',
    type: 'Checklist',
    readTime: '12 min read',
    date: '2025-12-10',
    featured: false,
    link: '#',
  },
  {
    id: '7',
    category: 'tools',
    title: 'sentriora/scope-parser: Scope Definition Parser',
    description: 'Library for parsing and validating bug bounty / assessment scope definitions. Supports wildcard domains, CIDR ranges, and exclusion rules.',
    type: 'Open Source Tool',
    readTime: '6 min read',
    date: '2025-11-28',
    featured: false,
    link: 'https://github.com/sentriora/scope-parser',
    external: true,
  },
  {
    id: '8',
    category: 'research',
    title: 'Cloud Misconfiguration Taxonomy for AWS, GCP, Azure',
    description: 'Structured taxonomy of 150+ cloud misconfiguration types with prevalence data, impact ratings, and detection queries for each major provider.',
    type: 'Research Dataset',
    readTime: '28 min read',
    date: '2025-11-20',
    featured: false,
    link: '#',
  },
]

export default function Resources() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sentriora-primary/10 text-sentriora-primary text-sm font-medium mb-8 animate-fade-in">
            <BookOpen className="w-4 h-4" />
            Research, Methodology & Tools
          </div>
          <h1 className="heading-1 mb-6 animate-slide-up">Security <span className="text-sentriora-primary">Resources</span></h1>
          <p className="body-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            Our published research, methodology guides, open-source tools, and webinar recordings.
            All materials are free — no registration required.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 lg:py-12 bg-sentriora-surface/50 border-y border-sentriora-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center" role="tablist" aria-label="Resource categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={cat.id === 'all'}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  cat.id === 'all'
                    ? 'bg-sentriora-primary text-sentriora-bg'
                    : 'bg-sentriora-surface text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-surface-hover'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {resources.map((resource, i) => (
              <article
                key={resource.id}
                className={`card relative flex flex-col h-full ${resource.featured ? 'border-sentriora-primary/50 ring-1 ring-sentriora-primary/30' : ''} animate-slide-up`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {resource.featured && (
                  <div className="absolute -top-3 right-3 px-2 py-0.5 bg-sentriora-primary text-sentriora-bg text-xs font-medium rounded-full">
                    Featured
                  </div>
                )}
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 text-xs font-medium bg-sentriora-surface border border-sentriora-border rounded text-sentriora-muted">
                    {resource.type}
                  </span>
                  <span className="text-xs text-sentriora-muted">{resource.readTime}</span>
                </div>
                <h3 className="heading-3 mb-3 flex-1">{resource.title}</h3>
                <p className="body mb-4 flex-1">{resource.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-sentriora-border">
                  <time className="body-sm text-sentriora-muted">{new Date(resource.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                  <a
                    href={resource.link}
                    className={`link body-sm flex items-center gap-1 ${resource.external ? '' : ''}`}
                    target={resource.external ? '_blank' : undefined}
                    rel={resource.external ? 'noopener noreferrer' : undefined}
                  >
                    {resource.external ? 'View on GitHub' : 'Read Resource'}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-secondary">
              Load More Resources
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Stay Updated</h2>
          <p className="body-lg mb-8">
            Monthly digest of new research, methodology updates, and tool releases.
            No spam, unsubscribe anytime.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="input flex-1"
              required
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <p className="mt-4 body-sm text-sentriora-muted">
            By subscribing, you agree to our <a href="/privacy" className="link">Privacy Policy</a>.
          </p>
        </div>
      </section>

      {/* Open Source */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-2 mb-4">Open Source</h2>
            <p className="body-lg">Tools and libraries we've released under MIT/Apache 2.0 licenses.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'metis-cli', desc: 'CLI for METIS workspace automation', stars: '342', language: 'Go' },
              { name: 'scope-parser', desc: 'Scope definition parser & validator', stars: '187', language: 'TypeScript' },
              { name: 'finding-schema', desc: 'JSON Schema for vulnerability findings', stars: '94', language: 'JSON' },
              { name: 'attack-path-dsl', desc: 'DSL for expressing attack paths', stars: '67', language: 'Rust' },
              { name: 'compliance-mapper', desc: 'Finding-to-framework mapping engine', stars: '156', language: 'Python' },
              { name: 'report-generator', desc: 'Templated security report generator', stars: '203', language: 'Go' },
            ].map((repo, i) => (
              <article key={repo.name} className="card p-6 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sentriora-primary">sentriora/{repo.name}</span>
                  <a href={`https://github.com/sentriora/${repo.name}`} target="_blank" rel="noopener noreferrer" className="link body-sm flex items-center gap-1">
                    View
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="body mb-4">{repo.desc}</p>
                <div className="flex items-center gap-4 text-sentriora-muted body-sm">
                  <span className="flex items-center gap-1">
                    <Code className="w-3.5 h-3.5" />
                    {repo.language}
                  </span>
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" />
                    {repo.stars} stars
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="https://github.com/sentriora" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              View All on GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
