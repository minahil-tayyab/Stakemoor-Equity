import { Link } from 'react-router-dom';
import { SITE } from '../config';

const EXPLORE = [
  { to: '/about', label: 'About Us' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/features', label: 'Features' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/what-is-ai-trading', label: 'What Is AI Trading' },
  { to: '/ai-trading-for-beginners', label: 'AI Trading for Beginners' },
  { to: '/review', label: 'Stakemoor Equity Review' },
  { to: '/why-invest', label: 'Why Invest' },
];

const MARKETS = [
  { to: '/ai-crypto-trading', label: 'AI Crypto Trading' },
  { to: '/ai-forex-trading', label: 'AI Forex Trading' },
  { to: '/ai-gold-trading', label: 'AI Gold Trading' },
  { to: '/ai-stock-trading', label: 'AI Stock Trading' },
  { to: '/ai-trading-signals', label: 'AI Trading Signals' },
  { to: '/automated-trading', label: 'Automated Trading' },
];

const SUPPORT = [
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/demo-account', label: 'Demo Account' },
  { to: '/risk-management-tools', label: 'Risk Management Tools' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/risk-disclosure', label: 'Risk Disclosure' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand" style={{ fontSize: 19 }}>
              Stakemoor Equity
            </span>
            <p>
              An AI trading platform built for Australians. Scan crypto, forex, stocks, gold and indices from one
              simple, browser-based dashboard.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Markets</h4>
            <ul>
              {MARKETS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              {SUPPORT.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name} · {SITE.domain}
          </span>
          <span>Australian-focused support · Encrypted data (SSL) · AU$250 minimum deposit</span>
          <a href={`mailto:${SITE.supportEmail}`} style={{ color: 'var(--muted)' }}>
            {SITE.supportEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
