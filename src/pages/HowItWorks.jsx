import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const STEPS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
    title: 'Step 1: Create Your Free Account',
    text: 'Fill in the short form with your name, email and Australian phone number. Registration is free and takes under 2 minutes.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Step 2: Get a Call from Your Account Manager',
    text: 'A Stakemoor Equity account manager will call you, usually within 24 hours. They will:',
    list: [
      'Explain how the platform works',
      'Ask about your goals and how much risk you are comfortable with',
      'Help you verify your identity',
    ],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
    title: 'Step 3: Fund Your Account',
    text: 'Deposit a minimum of AU$250 with our partner broker, Vertex Markets. Your money is held by the broker in your own trading account, not by Stakemoor Equity.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Step 4: Choose a Mode and Start Trading',
    text: 'Pick Automated mode or Signal mode, set your risk limits, and the AI gets to work. You can track every trade from your dashboard.',
  },
];

const PIPELINE = [
  ['Collects data', 'Live prices, charts, volume and market news from across crypto, forex, stocks and commodities.'],
  ['Analyses patterns', 'Machine learning models look for trends, momentum and price patterns.'],
  ['Checks your rules', 'Every idea is filtered through your risk limits and chosen markets.'],
  ['Creates a signal', 'A clear buy or sell idea with a suggested entry, stop-loss and take-profit.'],
  ['Acts or alerts', 'In Automated mode it places the trade. In Signal mode it waits for your approval.'],
];

const MODES = [
  {
    title: 'Automated Mode',
    points: [
      'Who places trades: the AI, within your limits',
      'Time needed: very little',
      'Best for: busy people and beginners',
      'Can you switch? Yes, at any time',
    ],
  },
  {
    title: 'Signal Mode',
    points: [
      'Who places trades: you, after reviewing the signal',
      'Time needed: a few minutes a day',
      'Best for: people who want full control',
      'Can you switch? Yes, at any time',
    ],
  },
];

const CONTROLS = [
  ['Stop-loss', 'Closes a trade if the price moves too far against you'],
  ['Take-profit', 'Locks in gains when a price target is hit'],
  ['Daily limit', 'Caps how much can be traded each day'],
  ['Market choice', 'Turn markets on or off, such as crypto only'],
  ['Pause button', 'Stop all automated trading with one click'],
];

const DASHBOARD = [
  'Open and closed trades in real time',
  'Account balance and trade history',
  'Current AI signals and settings',
  'Deposit and withdrawal requests',
];

const TRADES = [
  { sym: 'XAU/USD', meta: 'Buy · Automated mode', pnl: '+AU$42.10', up: true },
  { sym: 'AUD/USD', meta: 'Sell · Signal mode', pnl: '-AU$8.60', up: false },
  { sym: 'BTC/USD', meta: 'Buy · Automated mode', pnl: '+AU$95.40', up: true },
];

const MONEY = [
  ['Minimum deposit', 'AU$250'],
  ['Deposit methods', 'Bank transfer, debit/credit card'],
  ['Where funds are held', 'With Vertex Markets, in your own account'],
  ['Withdrawals', 'Request any time from your dashboard'],
  ['Withdrawal time', '1–3 business days'],
];

const NEEDS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10.5" r="1.6" />
        <path d="M5 17l3.5-3 3 2 4-3.5" />
      </svg>
    ),
    title: 'Be 18 or older',
    text: 'And live in Australia',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
    title: 'A valid photo ID',
    text: 'Such as a driver licence or passport',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-7 9 7" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
    title: 'Proof of address',
    text: 'Such as a recent bill or bank statement',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
      </svg>
    ),
    title: 'A minimum deposit',
    text: 'Of AU$250',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'A device with a web browser',
    text: 'No app download needed',
  },
];

const FAQ = [
  [
    'How does Stakemoor Equity work?',
    <p key="a">
      Stakemoor Equity uses AI to scan markets 24/7 and create trade signals. You either approve each trade yourself or
      let the platform trade automatically within your limits.
    </p>,
  ],
  [
    'Do I need trading experience?',
    <p key="a">
      No. The platform is built for beginners, and your account manager helps you set everything up.
    </p>,
  ],
  [
    'How long does it take to start?',
    <p key="a">
      Registration takes about 2 minutes. Most users are verified and ready to trade within 1–2 business days.
    </p>,
  ],
  [
    'Can I stop the AI at any time?',
    <p key="a">Yes. You can pause automated trading or switch to Signal mode whenever you want.</p>,
  ],
  [
    'Does the AI always make profitable trades?',
    <p key="a">
      No. AI improves speed and analysis, but some trades will lose money. Always set limits and only trade what you
      can afford to lose.
    </p>,
  ],
];

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Does Stakemoor Equity Work? AI Trading Explained in 4 Steps"
        description="See how Stakemoor Equity works, from free sign-up to your first AI trade. Learn what the AI does, how to set risk limits and how deposits and withdrawals work."
      />

      <PageHero
        title="How Does Stakemoor Equity Work? AI Trading Made Simple"
        lead="Stakemoor Equity does the hard part of trading for you: it watches the markets, studies the data and spots possible trades. You stay in control of your money, your limits and every setting. Here is exactly how Stakemoor Equity works, step by step."
        cta="Register Free in 2 Minutes"
      />

      {/* 4 steps - icon cards */}
      <section className="section">
        <div className="container">
          <h2>Getting Started with Stakemoor Equity in 4 Steps</h2>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {STEPS.map((s) => (
              <div className="card" key={s.title}>
                <span className="icon-tile">{s.icon}</span>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
                {s.list && (
                  <ul className="check-list" style={{ marginTop: 10, marginBottom: 0 }}>
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the scenes - split with pipeline visual */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What the Stakemoor Equity AI Does Behind the Scenes</h2>
              <p>
                Here is what happens every time the AI looks for a trade. This loop runs 24/7, so the platform keeps
                watching the markets even when you are not.
              </p>
              <ul className="check-list">
                <li>Collects data: live prices, charts, volume and market news from across crypto, forex, stocks and commodities.</li>
                <li>Analyses patterns: machine learning models look for trends, momentum and price patterns.</li>
                <li>Checks your rules: every idea is filtered through your risk limits and chosen markets.</li>
                <li>Creates a signal: a clear buy or sell idea with a suggested entry, stop-loss and take-profit.</li>
                <li>Acts or alerts: in Automated mode it places the trade. In Signal mode it waits for your approval.</li>
              </ul>
            </div>
            <div className="pipeline">
              {PIPELINE.map(([title, text], i) => (
                <div className="pipeline-step" key={title}>
                  <span className="pipeline-num">{i + 1}</span>
                  <div>
                    <b>{title}</b>
                    <span>{text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modes - compare cards */}
      <section className="section">
        <div className="container">
          <h2>Automated Mode vs Signal Mode</h2>
          <div className="compare">
            {MODES.map((m) => (
              <div className="card" key={m.title}>
                <h3>{m.title}</h3>
                <ul className="check-list" style={{ marginBottom: 0 }}>
                  {m.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk controls - full-width icon rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>You Stay in Control of Risk</h2>
          <p className="lead">The AI only works inside the rules you set. You can adjust these at any time:</p>
          <div style={{ marginTop: 22 }}>
            {CONTROLS.map(([title, text]) => (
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

      {/* Dashboard - split with trades visual */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>Your Stakemoor Equity Dashboard</h2>
              <p className="lead">
                Everything is in one simple, browser-based dashboard. No app download needed.
              </p>
              <ul className="check-list">
                {DASHBOARD.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="trades-card">
              <div className="trades-head">
                <span>Recent trades</span>
                <span style={{ color: 'var(--ok)' }}>● Live</span>
              </div>
              {TRADES.map((t) => (
                <div className="trade-row" key={t.sym}>
                  <div>
                    <span className="trade-sym">{t.sym}</span>
                    <span className="trade-meta"> · {t.meta}</span>
                  </div>
                  <span className={`trade-pnl ${t.up ? 'up' : 'down'}`}>{t.pnl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deposits & withdrawals */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Deposits and Withdrawals Work</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {MONEY.map(([i, d]) => (
                  <tr key={i}>
                    <td>{i}</td>
                    <td>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What you need - full-width icon rows */}
      <section className="section">
        <div className="container">
          <h2>What You Need to Get Started</h2>
          <div style={{ marginTop: 22 }}>
            {NEEDS.map((n) => (
              <div className="protect-row" key={n.title}>
                <span className="icon-tile">{n.icon}</span>
                <div>
                  <b>{n.title}</b>
                  <span>{n.text}</span>
                </div>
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
                            <h2>Ready to See How Stakemoor Equity Works for You?</h2>
              <p className="lead">
                Sign up free, talk to your account manager, and decide if AI trading fits your goals. There is no cost
                to register.
              </p>
              <p>
                Want to know more first? Read our full <Link to="/review">Stakemoor Equity Review</Link>.
              </p>
            </div>
            <RegistrationForm compact cta="Start My Free Registration" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>How Stakemoor Equity Works: FAQs</h2>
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
