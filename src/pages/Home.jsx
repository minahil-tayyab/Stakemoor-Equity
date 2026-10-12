import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import FloatingIcons from '../components/FloatingIcons';
import LiveDashboard from '../components/LiveDashboard';
import LiveTicker from '../components/LiveTicker';

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    ),
    title: 'AI That Never Sleeps',
    text: 'Markets move 24/7. Stakemoor Equity scans thousands of data points every second, so you don’t miss a move while you sleep or work.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h10M4 12h7" />
        <circle cx="17" cy="9" r="2.4" />
        <circle cx="14" cy="15" r="2.4" />
        <path d="M15 17.4H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v3" />
      </svg>
    ),
    title: 'Built-In Risk Controls',
    text: 'Set your own stop-loss, take-profit and daily limits. The AI works inside the rules you choose.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    ),
    title: 'Browser-Based, No App Needed',
    text: 'Stakemoor Equity works on any device through your web browser: desktop, laptop, tablet or phone. Nothing to download.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Beginner-Friendly Dashboard',
    text: 'Clean charts, plain-English signals and a simple layout. No confusing jargon.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="2.5" y="13" width="4.5" height="7" rx="2" />
        <rect x="17" y="13" width="4.5" height="7" rx="2" />
        <path d="M19 20v-2.5a3.5 3.5 0 0 0-3.5-3.5h-7A3.5 3.5 0 0 0 5 17.5V20" />
      </svg>
    ),
    title: 'Real Human Support',
    text: 'Every new user gets a dedicated account manager for setup and ongoing help.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
    title: 'Multi-Asset Access',
    text: 'Trade crypto, forex, stocks, gold and indices from one account.',
  },
];

const MARKETS = [
  ['Crypto', 'Bitcoin, Ethereum, Solana'],
  ['Forex', 'AUD/USD, EUR/USD, GBP/USD'],
  ['Stocks', 'Tesla, Apple, BHP'],
  ['Commodities', 'Gold, Silver, Oil'],
  ['Indices', 'ASX 200, S&P 500, NASDAQ'],
];

const SAFETY = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
      </svg>
    ),
    title: 'Data Security',
    text: '256-bit SSL encryption on every page.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Regulated Broker Partners',
    text: 'Your funds are held by the broker, not by Stakemoor Equity.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.6 13.4L11 3.8a2 2 0 0 0-1.4-.6H4a1.6 1.6 0 0 0-1.6 1.6v5.6c0 .5.2 1 .6 1.4l9.6 9.6a2 2 0 0 0 2.8 0l5.2-5.2a2 2 0 0 0 0-2.8z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </svg>
    ),
    title: 'Transparent Fees',
    text: 'No hidden charges for registration.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
    title: 'Full Control',
    text: 'Withdraw or pause trading whenever you want.',
  },
];

const AUDIENCES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </svg>
    ),
    title: 'Beginners',
    text: 'Beginners who want to try trading without learning complex charts.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Busy Professionals',
    text: 'Busy professionals who can’t watch markets all day.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Experienced Traders',
    text: 'Experienced traders who want faster data and automation.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    title: 'Australian-Focused',
    text: 'Australians looking for a local-focused platform with real support.',
  },
];

const FAQ = [
  [
    'What is Stakemoor Equity?',
    <p key="a">
      Stakemoor Equity is an AI trading platform for Australians. It analyses markets and gives trade signals or runs
      automated trades.
    </p>,
  ],
  [
    'Is there a Stakemoor Equity app?',
    <p key="a">No download is needed. Stakemoor Equity runs fully in your web browser on any device.</p>,
  ],
  ['How much do I need to start?', <p key="a">The minimum deposit is AU$250.</p>],
  [
    'Is Stakemoor Equity available in Australia?',
    <p key="a">Yes. Stakemoor Equity is built for Australian users only.</p>,
  ],
  [
    'Do I need trading experience?',
    <p key="a">No. The platform is beginner-friendly, and an account manager helps you get started.</p>,
  ],
  [
    'Can I withdraw my money?',
    <p key="a">Yes. You can request a withdrawal from your dashboard at any time.</p>,
  ],
  [
    'Does AI trading guarantee profits?',
    <p key="a">
      No. AI improves speed and analysis, but all trading carries risk. Only trade what you can afford to lose.
    </p>,
  ],
];

export default function Home() {
  return (
    <>
      <Seo
        title="Stakemoor Equity AI | AI Trading Platform for Australians, Start from AU$250"
        description="Stakemoor Equity is an AI trading platform built for Australians. It scans markets 24/7, shows clear trade signals and runs in your browser, with no app needed. Register free today."
      />

      {/* Hero + registration form */}
      <div className="hero">
      <FloatingIcons />
        <div className="container">
          <div className="hero-grid">
            <div>
                            <h1>Smarter Trading Starts with Stakemoor Equity AI</h1>
              <p className="lead">
                An automated trading platform that reads the markets for you: crypto, forex, stocks and commodities.
                Built for Australians and runs in your browser.
              </p>
              <ul className="hero-checks">
                <li>
                  <span className="hc-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  AI market scanning, 24/7
                </li>
                <li>
                  <span className="hc-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
                    </svg>
                  </span>
                  Start with AU$250
                </li>
                <li>
                  <span className="hc-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                    </svg>
                  </span>
                  No app download needed
                </li>
                <li>
                  <span className="hc-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L4.5 13.5H11L9.5 22 19 9.5h-6.5z" />
                    </svg>
                  </span>
                  Free registration in under 2 minutes
                </li>
              </ul>
              <div className="hero-stats">
                <div className="hero-stat">
                  <b>24/7</b>
                  <span>AI market scanning</span>
                </div>
                <div className="hero-stat">
                  <b>AU$250</b>
                  <span>Minimum deposit</span>
                </div>
                <div className="hero-stat">
                  <b>&lt;2 min</b>
                  <span>Free registration</span>
                </div>
              </div>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="trust-bar">
        <div className="container">
          <span>Australian-focused support</span>
          <span>Encrypted data (SSL)</span>
          <span>Partnered with regulated brokers</span>
          <span>Demo mode available</span>
        </div>
      </div>

      {/* What is Stakemoor Equity */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>What Is Stakemoor Equity?</h2>
              <p>
                Stakemoor Equity is an AI trading platform made for everyday Australians. It uses machine learning to
                study price charts, news and market trends in real time. Then it turns that data into simple trade
                signals you can act on, or let run automatically.
              </p>
              <p>
                You don’t need years of trading experience. You set your budget and risk level, and the AI handles the
                heavy research work.
              </p>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* 3 steps */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Stakemoor Equity AI Works: 3 Simple Steps</h2>
          <div className="steps">
            <div className="step">
              <h3>Step 1: Register Free</h3>
              <p>Fill in the short form. It takes less than 2 minutes.</p>
            </div>
            <div className="step">
              <h3>Step 2: Fund Your Account</h3>
              <p>
                Start with a minimum deposit of AU$250 through a partner broker. Your account manager will guide you.
              </p>
            </div>
            <div className="step">
              <h3>Step 3: Trade with AI</h3>
              <p>Choose manual signals or automated trading. Set your limits, then track every trade on your dashboard.</p>
            </div>
          </div>
          <div style={{ marginTop: 28 }}>
            <a href="#register" className="btn">
              Start My Free Registration →
            </a>
          </div>
        </div>
      </section>

      {/* Why Australians choose */}
      <section className="section">
        <div className="container">
          <h2>Why Australians Choose Stakemoor Equity</h2>
          <div className="grid-3">
            {FEATURES.map((f) => (
              <div className="card" key={f.title}>
                <span className="icon-tile">{f.icon}</span>
                <h3>{f.title}</h3>
                <p style={{ marginBottom: 0 }}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="section section-alt">
        <div className="container">
          <h2>Markets You Can Trade with Stakemoor Equity AI</h2>
          <LiveTicker />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Market</th>
                  <th>Examples</th>
                </tr>
              </thead>
              <tbody>
                {MARKETS.map(([m, ex]) => (
                  <tr key={m}>
                    <td>{m}</td>
                    <td>{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="section">
        <div className="container">
          <h2>Automated Trading or Manual Signals: You Decide</h2>
          <div className="compare">
            <div className="card">
              <h3>Automated Mode</h3>
              <p style={{ marginBottom: 0 }}>
                The AI opens and closes trades based on your settings. Good for busy people.
              </p>
            </div>
            <div className="card">
              <h3>Signal Mode</h3>
              <p style={{ marginBottom: 0 }}>
                The AI suggests the trade and you approve it. Good if you want full control.
              </p>
            </div>
          </div>
          <p>You can switch between modes at any time.</p>
        </div>
      </section>

      {/* Safety */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is Stakemoor Equity Safe and Legit?</h2>
          <p className="lead">We know trust matters. Here is how Stakemoor Equity protects you:</p>
          <div className="grid-4">
            {SAFETY.map((s) => (
              <div className="card" key={s.title}>
                <span className="icon-tile">{s.icon}</span>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
          <Link to="/review" className="review-cta">
            <span>
              Read our full <strong>Stakemoor Equity Review</strong> for an honest breakdown.
            </span>
            <span className="review-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section">
        <div className="container">
          <h2>Who Is Stakemoor Equity For?</h2>
          <div className="grid-4">
            {AUDIENCES.map((a) => (
              <div className="card" key={a.title}>
                <span className="icon-tile">{a.icon}</span>
                <h3>{a.title}</h3>
                <p style={{ marginBottom: 0 }}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA + repeat form */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Start Trading in Minutes</h2>
              <p className="lead">
                Join Australians using AI to make smarter trading decisions. Registration is free and takes under 2
                minutes.
              </p>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li>Free to register - no hidden charges</li>
                <li>Start with a minimum deposit of AU$250</li>
                <li>Your account manager guides every step</li>
              </ul>
            </div>
            <RegistrationForm cta="Get Started with Stakemoor Equity AI" compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Trading crypto, forex and CFDs involves high risk and may not suit every investor. You could lose some or
            all of your deposit. Past performance does not guarantee future results. Stakemoor Equity does not provide
            financial advice. Please read our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
