import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const CORE = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    ),
    title: '24/7 AI Market Scanning',
    text: 'The AI keeps watching thousands of price movements around the clock, so opportunities are never missed while you sleep.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Clear Trade Signals',
    text: 'Every signal arrives with an entry level, stop-loss, take-profit and the reason behind it. No black boxes.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M10 9l6 3-6 3z" />
      </svg>
    ),
    title: 'Automated Mode',
    text: 'Set your rules once and let the AI open and manage trades for you, within the limits you choose.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Signal Mode',
    text: 'Prefer full control? Review each idea and approve, resize or skip it with a single click.',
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
    text: 'Stop-loss, take-profit and daily loss limits are applied to every trade the AI suggests.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
    title: 'One-Click Kill Switch',
    text: 'Stop every automated trade instantly, whenever you want. Full control stays in your hands.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M12 7v5" />
        <circle cx="12" cy="15.5" r="0.5" />
      </svg>
    ),
    title: 'Real-Time Alerts',
    text: 'Get notified by email, SMS or browser push the moment a market you follow starts to move.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Easy Dashboard',
    text: 'Balance, open trades, signals and results on one clean screen, explained in plain English.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'Works on Any Device',
    text: 'No app download needed. The platform runs in any web browser on your laptop, tablet or phone.',
  },
];

const TOOLKIT = [
  ['Stop-loss', 'Closes a trade automatically if the price moves against you.'],
  ['Take-profit', 'Locks in your gains the moment your target is reached.'],
  ['Daily loss limit', 'Pauses trading for the day once losses hit the level you set.'],
  ['Max open trades', 'Caps how many trades can run at the same time.'],
  ['Leverage control', 'Choose a leverage level you are comfortable with, within ASIC limits.'],
  ['News filter', 'Avoids opening new trades right before major announcements.'],
];

const EXTRAS = [
  ['Demo account', 'Practise with AU$10,000 in virtual funds before trading for real.'],
  ['Dedicated account manager', 'Real human support on Australian hours, from sign-up onwards.'],
  ['Multi-market access', 'Crypto, forex, stocks, commodities and indices from one account.'],
  ['No app download', 'Everything runs securely in your browser on any device.'],
];

const FAQ = [
  [
    'Do I need any experience to use these features?',
    <p key="a">
      No. Every feature is explained in plain English, and your account manager helps you set everything up.
    </p>,
  ],
  [
    'Can I use the features on my phone?',
    <p key="a">
      Yes. The platform runs in your browser, so every feature works on a phone, tablet or computer with no app
      download.
    </p>,
  ],
  [
    'Which features are included from day one?',
    <p key="a">
      Everything. Signals, risk controls, alerts, the dashboard, the kill switch and the demo account are all
      included with your free account.
    </p>,
  ],
  [
    'Can I switch between Automated and Signal mode?',
    <p key="a">Yes, at any time, from your dashboard settings.</p>,
  ],
  [
    'Is the demo account really free?',
    <p key="a">Yes. The demo account is free, needs no deposit and lasts 30 days.</p>,
  ],
];

export default function Features() {
  return (
    <>
      <Seo
        title="Features | AI Trading Platform Tools for Australians"
        description="Explore the features of Stakemoor Equity: 24/7 AI market scanning, clear trade signals, risk controls, a one-click kill switch and a simple dashboard."
      />

      <PageHero
        title="Trading Features Built for Australian Investors"
        lead="Everything you need to trade with AI support is already included. No add-ons, no upgrades, no complexity. Here is the full toolkit you get with a free Stakemoor Equity account."
        bullets={[
          'Every feature included with your free account',
          'Works in any web browser, on any device',
          'Built-in risk controls on every trade',
          'Start from AU$250',
        ]}
        cta="Get Started Free"
      />

      {/* Core features */}
      <section className="section">
        <div className="container">
          <h2>Core Platform Features</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {CORE.map((f) => (
              <div className="card" key={f.title}>
                <span className="icon-tile">{f.icon}</span>
                <h3>{f.title}</h3>
                <p style={{ marginBottom: 0 }}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard split */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>Your Dashboard at a Glance</h2>
              <p className="lead">
                One simple, browser-based screen holds everything: your balance, open and closed trades, current
                signals, settings, and deposit and withdrawal requests.
              </p>
              <ul className="check-list">
                <li>Open and closed trades in real time</li>
                <li>Every AI signal with its entry, stop-loss and target</li>
                <li>Risk settings you can change at any time</li>
                <li>Withdrawals requested straight from the dashboard</li>
              </ul>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="section">
        <div className="container">
          <h2>Two Ways to Trade, One Platform</h2>
          <div className="compare" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>Automated Mode</h3>
              <p style={{ marginBottom: 0 }}>
                The AI opens and manages trades within your settings. Perfect if you are busy and want the markets
                watched around the clock.
              </p>
            </div>
            <div className="card">
              <h3>Signal Mode</h3>
              <p style={{ marginBottom: 0 }}>
                The AI suggests each trade and you approve it first. Perfect if you want to stay fully in control
                while you learn.
              </p>
            </div>
          </div>
          <p>You can switch between the two modes whenever you like.</p>
        </div>
      </section>

      {/* Risk toolkit */}
      <section className="section section-alt">
        <div className="container">
          <h2>Your Risk Management Toolkit</h2>
          <p className="lead">The AI only ever works inside the rules you set. These tools come as standard:</p>
          <div style={{ marginTop: 22 }}>
            {TOOLKIT.map(([title, text]) => (
              <div className="protect-row" key={title}>
                <span className="icon-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras */}
      <section className="section">
        <div className="container">
          <h2>And There Is More Included</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {EXTRAS.map(([label, value]) => (
              <div className="fact-card" key={label}>
                <span className="fact-label">{label}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Try Every Feature for Yourself</h2>
              <p className="lead">
                Registration is free and takes under 2 minutes. Start from AU$250 and see how the AI works with your
                own eyes, or practise first with a free demo account.
              </p>
              <p>
                Want to see the process first? Read <Link to="/how-it-works">How Stakemoor Equity Works</Link>.
              </p>
            </div>
            <RegistrationForm compact />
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
