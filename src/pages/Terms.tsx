import { Shield, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const lastUpdated = 'January 15, 2026'

const sections = [
  {
    title: '1. Agreement to Terms',
    content: `By accessing or using Sentriora's websites, METIS platform, or Enterprise services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part, you may not use the Services.`
  },
  {
    title: '2. Definitions',
    content: `• "Sentriora", "we", "us", "our" — Sentriora Ltd, a UK company.
    • "Customer", "you", "your" — The individual or entity using the Services.
    • "METIS" — Our AI-assisted cybersecurity workspace platform.
    • "Enterprise Services" — Security assessments, continuous programs, advisory retainers.
    • "Workspace" — Your isolated METIS environment containing projects, findings, and data.
    • "Content" — Data, findings, reports, and materials you create or upload.`
  },
  {
    title: '3. Account Registration',
    content: `• You must be 18+ and authorized to bind your organization.
    • Provide accurate, complete registration information.
    • Maintain credential confidentiality. Notify us immediately of unauthorized access.
    • One account per individual. Organization accounts via team workspaces.
    • We may reject or terminate accounts violating these Terms.`
  },
  {
    title: '4. METIS Platform Terms',
    content: `4.1 Access & License
    Subject to these Terms, we grant you a limited, non-exclusive, non-transferable license to access and use METIS for your internal security operations.

    4.2 Private Beta
    METIS is currently in private beta. Access is invitation-only. Features may change, be unavailable, or contain bugs. No SLA applies during beta.

    4.3 Usage Limits
    Plans include defined limits (seats, projects, AI credits). Exceeding limits may result in throttling or upgrade requests.

    4.4 Your Content
    You retain all rights to your Content. You grant us a license to host, process, and display Content solely to provide the Services.

    4.5 Prohibited Uses
    You may not: (a) reverse engineer METIS; (b) use for illegal activities; (c) scan or test systems you don't own/authorize; (d) interfere with platform integrity; (e) resell access.`
  },
  {
    title: '5. Enterprise Services Terms',
    content: `5.1 Engagement Agreement
    Each Enterprise engagement is governed by a signed Statement of Work (SoW) incorporating these Terms.

    5.2 Scope & Authorization
    Customer must provide written authorization for all in-scope assets. Testing only occurs within agreed scope and windows.

    5.3 Deliverables
    Reports, findings, and artifacts delivered per SoW. Cryptographically signed verification available.

    5.4 Remediation & Retesting
    One retest of remediated findings included within 90 days of report delivery. Additional retesting at agreed rates.

    5.5 No Guarantee of Security
    Assessments identify vulnerabilities within scope at time of testing. We do not guarantee absence of vulnerabilities or future security.`
  },
  {
    title: '6. Intellectual Property',
    content: `• Sentriora IP: All rights to METIS, methodologies, tools, and proprietary technology remain with Sentriora.
    • Customer IP: You retain all rights to your Content and pre-existing IP.
    • Feedback: Suggestions, bug reports, or feedback you provide may be used freely by Sentriora.
    • Open Source: Components under MIT/Apache 2.0 licenses retain their respective licenses.`
  },
  {
    title: '7. Confidentiality',
    content: `• Both parties protect Confidential Information (non-public business, technical, customer data).
    • Standard exceptions: public knowledge, independent development, legal requirement.
    • METIS workspace data is Customer Confidential Information.
    • Assessment findings are Sentriora Confidential Information until delivered.`
  },
  {
    title: '8. Data Protection',
    content: `• Data Processing Addendum (DPA) incorporated by reference for METIS and Enterprise.
    • We act as Data Processor for Customer personal data in METIS; Controller for account data.
    • See Privacy Policy for details. DPA available at privacy@sentriora.com.`
  },
  {
    title: '9. Fees & Payment',
    content: `• METIS: Monthly/annual billing in advance. Prices in USD. Taxes extra.
    • Enterprise: Per SoW. 50% on signing, 50% on delivery (or per SoW).
    • Late payments: 1.5%/month interest. Services may be suspended.
    • Refunds: METIS monthly — no partial refunds. Annual — pro-rata after 30-day notice. Enterprise — per SoW.`
  },
  {
    title: '10. Warranties & Disclaimers',
    content: `• We warrant Services performed professionally, consistent with industry standards.
    • SERVICES PROVIDED "AS IS" WITHOUT WARRANTIES OF MERCHANTABILITY, FITNESS, OR NON-INFRINGEMENT.
    • NO GUARANTEE OF VULNERABILITY DETECTION, SECURITY, OR UNINTERRUPTED ACCESS.
    • BETA SERVICES PROVIDED WITHOUT ANY WARRANTY.`
  },
  {
    title: '11. Limitation of Liability',
    content: `• NEITHER PARTY LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.
    • SENTRIORA'S AGGREGATE LIABILITY LIMITED TO FEES PAID IN PRIOR 12 MONTHS (METIS) OR SOW VALUE (ENTERPRISE).
    • EXCEPTIONS: CONFIDENTIALITY, IP INFRINGEMENT, FRAUD, DATA PROTECTION OBLIGATIONS.`
  },
  {
    title: '12. Indemnification',
    content: `• Customer indemnifies Sentriora against claims from: (a) Customer Content; (b) unauthorized testing; (c) Terms violation.
    • Sentriora indemnifies Customer against: (a) IP infringement by METIS; (b) data protection breaches by Sentriora.`
  },
  {
    title: '13. Term & Termination',
    content: `• METIS: Month-to-month or annual. Cancel anytime, effective end of period.
    • Enterprise: Per SoW term. Either party may terminate for material breach with 30-day cure period.
    • Effect of Termination: Access revoked. Customer data exported within 30 days. Backups deleted after 90 days.
    • Surviving Provisions: Confidentiality, IP, Liability, Indemnification, Data Protection.`
  },
  {
    title: '14. General Provisions',
    content: `• Governing Law: England & Wales. Exclusive jurisdiction: English courts.
    • Entire Agreement: These Terms + SoW + DPA + Privacy Policy constitute entire agreement.
    • Amendments: 30-day notice for material changes. Continued use = acceptance.
    • Assignment: Not without consent (except affiliates, acquisitions).
    • Force Majeure: Neither party liable for events beyond reasonable control.
    • No Waiver: Failure to enforce ≠ waiver.
    • Severability: Invalid provisions severed; remainder enforced.`
  },
  {
    title: '15. Contact',
    content: `Questions about these Terms: legal@sentriora.com
    Postal: Sentriora Ltd, 71-75 Shelton Street, London WC2H 9JQ, UK`
  },
]

export default function Terms() {
  return (
    <>
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-4 animate-slide-up">Terms of Service</h1>
            <p className="body-sm text-sentriora-muted mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Last updated: {lastUpdated}
            </p>
            <p className="body-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
              These terms govern your use of Sentriora's websites, METIS platform, and Enterprise services.
              Please read them carefully.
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
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-sentriora-surface border-y border-sentriora-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Questions About These Terms?</h2>
          <p className="body-lg mb-10">
            Contact our legal team at <a href="mailto:legal@sentriora.com" className="link">legal@sentriora.com</a>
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
