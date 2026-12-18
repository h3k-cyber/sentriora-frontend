import { Shield, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const lastUpdated = 'January 15, 2026'

const sections = [
  {
    title: '1. Data Controller',
    content: `Sentriora Ltd ("we", "us", "our") is the data controller for personal data processed through our websites, services, and platforms. Contact: privacy@sentriora.com.`
  },
  {
    title: '2. Data We Collect',
    content: `We collect the following categories of personal data:
    • Account Data: Name, email address, company, role, authentication credentials (hashed).
    • Usage Data: IP address, browser type, pages visited, timestamps, feature interactions.
    • Communication Data: Messages you send via contact forms, support channels, or email.
    • Payment Data: Processed by our payment processor (Stripe). We do not store full card details.
    • METIS Workspace Data: Security findings, project data, scan results, and collaboration content you create within METIS.`
  },
  {
    title: '3. Legal Basis for Processing',
    content: `We process personal data under the following lawful bases:
    • Contract Performance: To provide METIS workspace and Enterprise services.
    • Legitimate Interest: Security monitoring, fraud prevention, service improvement.
    • Consent: Marketing communications, optional analytics cookies.
    • Legal Obligation: Compliance with tax, accounting, and regulatory requirements.`
  },
  {
    title: '4. Purpose of Processing',
    content: `We use your data to:
    • Provide and maintain METIS and Enterprise services
    • Authenticate and authorize access to your account
    • Send service-related communications (security alerts, billing, updates)
    • Respond to support requests and inquiries
    • Improve our products through usage analytics (with consent)
    • Send marketing communications (with consent, opt-out anytime)
    • Comply with legal obligations and enforce our terms`
  },
  {
    title: '5. Data Sharing',
    content: `We do not sell personal data. We share data only with:
    • Subprocessors: Cloud hosting (Cloudflare, Supabase), payment (Stripe), email (Resend), analytics (Plausible - opt-in). All subprocessors sign DPAs.
    • Legal Authorities: When required by law or to protect rights/safety.
    • Business Transfers: In connection with merger, acquisition, or asset sale (with notice).
    • With Your Consent: For specific integrations you enable.`
  },
  {
    title: '6. International Transfers',
    content: `Our infrastructure is hosted in the EU (Frankfurt) and US (Virginia). Transfers outside the EEA use Standard Contractual Clauses or adequacy decisions. METIS workspace data remains in your selected region.`
  },
  {
    title: '7. Data Retention',
    content: `• Account Data: Retained while account is active, plus 30 days after deletion request.
    • Usage Data: 13 months (analytics), 30 days (security logs).
    • Communication Data: 3 years from last contact.
    • METIS Workspace Data: Retained per your workspace retention policy (default 7 years for findings).
    • Backup Retention: 90 days in encrypted backups.`
  },
  {
    title: '8. Your Rights (GDPR/UK GDPR)',
    content: `You have the right to:
    • Access: Request a copy of your personal data.
    • Rectification: Correct inaccurate data.
    • Erasure: Request deletion (subject to legal obligations).
    • Restriction: Limit processing in certain circumstances.
    • Portability: Receive your data in a structured format.
    • Objection: Object to processing based on legitimate interest.
    • Withdraw Consent: For marketing and optional analytics.
    Submit requests to privacy@sentriora.com. We respond within 30 days.`
  },
  {
    title: '9. Security Measures',
    content: `• Encryption at rest (AES-256) and in transit (TLS 1.3)
    • Customer-managed encryption keys available (Enterprise)
    • SOC 2 Type II certified infrastructure
    • Regular penetration testing and vulnerability scanning
    • Role-based access control and audit logging
    • Incident response plan with 72-hour breach notification`
  },
  {
    title: '10. Cookies & Tracking',
    content: `• Essential: Session authentication, CSRF protection, load balancing (no consent required).
    • Analytics: Plausible (privacy-friendly, no cookies) — opt-in only.
    • Marketing: None on our marketing site. Third-party platforms (LinkedIn, Twitter) may set cookies when you click social links.
    Manage preferences via our cookie banner or browser settings.`
  },
  {
    title: '11. Children\'s Privacy',
    content: `Our services are not directed to individuals under 16. We do not knowingly collect data from children. If you believe we have collected such data, contact us for immediate deletion.`
  },
  {
    title: '12. Changes to This Policy',
    content: `We may update this policy. Material changes will be notified via email (for account holders) and posted on this page with an updated "Last Updated" date. Continued use constitutes acceptance.`
  },
  {
    title: '13. Contact',
    content: `Data Protection Officer: privacy@sentriora.com
    Postal: Sentriora Ltd, 71-75 Shelton Street, London WC2H 9JQ, UK
    ICO Registration: ZB123456 (example)`
  },
]

export default function Privacy() {
  return (
    <>
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-4 animate-slide-up">Privacy Policy</h1>
            <p className="body-sm text-sentriora-muted mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Last updated: {lastUpdated}
            </p>
            <p className="body-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
              This policy describes how Sentriora collects, uses, and protects your personal data
              when you use our websites, METIS platform, and Enterprise services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="space-y-10">
            {sections.map((section, i) => (
              <div key={section.title} className="animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                <dt className="heading-3 mb-3">{section.title}</dt>
                <dd className="body whitespace-pre-line">{section.content}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 pt-8 border-t border-sentriora-border card p-6">
            <h3 className="heading-3 mb-4">Quick Summary</h3>
            <ul className="space-y-2 body-sm">
              <li><strong>We don't sell your data.</strong> Ever.</li>
              <li><strong>You own your METIS workspace data.</strong> Export anytime.</li>
              <li><strong>Minimal analytics.</strong> Privacy-friendly, opt-in only.</li>
              <li><strong>Strong security.</strong> AES-256, TLS 1.3, SOC 2 infrastructure.</li>
              <li><strong>Your rights respected.</strong> Access, delete, port — just email us.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Questions About Your Data?</h2>
          <p className="body-lg mb-10">
            Contact our Data Protection Officer at <a href="mailto:privacy@sentriora.com" className="link">privacy@sentriora.com</a>
            or use our contact form.
          </p>
          <Link to="/contact" className="btn-secondary inline-flex">
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
