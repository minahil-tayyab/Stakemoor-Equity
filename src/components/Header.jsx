import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#152219" stroke="#D4A94E" strokeWidth="1.4" />
      <path d="M16 5l9 11-9 11-9-11z" fill="none" stroke="#D4A94E" strokeWidth="1.8" />
      <text x="16" y="21" fontFamily="Arial, sans-serif" fontSize="14" fill="#E5BA5F" textAnchor="middle" fontWeight="bold">
        S
      </text>
    </svg>
  );
}

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/features', label: 'Features' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <LogoMark />
          Stakemoor Equity
        </Link>
        <nav className="nav">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/" className="btn nav-cta">
            Register Free
          </Link>
        </nav>
        <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      <div className={`mobile-nav${open ? ' open' : ''}`}>
        {NAV.map((item) => (
          <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link to="/" className="btn" style={{ marginTop: 14 }} onClick={() => setOpen(false)}>
          Register Free
        </Link>
      </div>
    </header>
  );
}
