import { Link } from 'react-router-dom'
import { Shield, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  product: [
    { label: 'METIS', href: '/metis' },
    { label: 'Enterprise', href: '/enterprise' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Request Access', href: '/request-access' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Resources', href: '/resources' },
    { label: 'Methodology', href: '/methodology' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com', icon: Github },
    { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { label: 'Email', href: 'mailto:hello@sentriora.com', icon: Mail },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-sentriora-surface border-t border-sentriora-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-sentriora-text" aria-label="Sentriora Home">
              <Shield className="w-8 h-8 text-sentriora-primary" />
              <span className="text-xl font-bold tracking-tight">SENTRIORA</span>
            </Link>
            <p className="mt-4 body-sm max-w-xs">
              AI-assisted cybersecurity workspace and enterprise security services.
              Building the future of security operations.
            </p>
          </div>

          {/* Product */}
          <nav aria-label="Product links">
            <h3 className="font-semibold text-sentriora-text mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="link body-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company links">
            <h3 className="font-semibold text-sentriora-text mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="link body-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal links">
            <h3 className="font-semibold text-sentriora-text mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="link body-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-sentriora-text mb-4">Connect</h3>
            <div className="flex gap-4">
              {footerLinks.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sentriora-muted hover:text-sentriora-primary transition-colors"
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sentriora-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="body-sm text-center md:text-left">
            © {new Date().getFullYear()} Sentriora. All rights reserved.
          </p>
          <p className="body-sm text-center md:text-left">
            Not a generic startup template — built for security professionals.
          </p>
        </div>
      </div>
    </footer>
  )
}
