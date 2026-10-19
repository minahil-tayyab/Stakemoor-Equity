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
    title: 'Step 1: Open Your Account at No Cost',
    text: 'Complete the brief form with your name, email and Australian phone number. Signing up is free and takes under 2 minutes.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Step 2: Receive a Call from Your Account Manager',
    text: 'An account manager from Stakemoor Equity will phone you, normally within 24 hours. During the call they will:',
    list: [
      'Walk you through how the platform operates',
      'Discuss your goals and the level of risk you are comfortable taking',
      'Assist you with identity verification',
    ],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
    title: 'Step 3: Add Funds to Your Account',
    text: 'Make a deposit of at least AU$250 with our partner broker, Vertex Markets. The broker, rather than Stakemoor Equity, holds your money in your own trading account.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Step 4: Pick a Mode and Begin Trading',
    text: 'Select Automated mode or Signal mode, define your risk limits, and the AI takes over. Every trade can be followed from your dashboard.',
  },
];

const PIPELINE = [
  ['Gathers data', 'Real-time prices, charts, volume and market news covering crypto, forex, stocks and commodities.'],
  ['Studies patterns', 'Machine learning models search for trends, momentum and price formations.'],
  ['Applies your rules', 'Each idea passes through your risk limits and selected markets.'],
  ['Generates a signal', 'A straightforward buy or sell suggestion, complete with a proposed entry, stop-loss and take-profit.'],
  ['Takes action or alerts you', 'In Automated mode the trade is placed for you. In Signal mode it awaits your approval.'],
];

const MODES = [
  {
    title: 'Automated Mode',
    points: [
      'Who opens trades: the AI, within the limits you set',
      'Time required: minimal',
      'Ideal for: busy people and those new to trading',
      'Can you change modes? Yes, whenever you like',
    ],
  },
  {
    title: 'Signal Mode',
    points: [
      'Who opens trades: you, once you have reviewed the signal',
      'Time required: a few minutes each day',
      'Ideal for: people who prefer complete control',
      'Can you change modes? Yes, whenever you like',
    ],
  },
];

const CONTROLS = [
  ['Stop-loss', 'Ends a trade when the price moves too far against your position'],
  ['Take-profit', 'Secures your gains once a price target is reached'],
  ['Daily limit', 'Sets a ceiling on how much can be traded per day'],
  ['Market selection', 'Switch individual markets on or off, for example crypto only'],
  ['Pause control', 'Halt all automated trading with a single click'],
];

const DASHBOARD = [
  'Active and completed trades as they happen',
  'Your account balance and trading history',
  'Live AI signals along with your settings',
  'Requests to deposit or withdraw funds',
];

const TRADES = [
  { sym: 'XAU/USD', meta: 'Buy order · Automated mode', pnl: '+AU$42.10', up: true },
  { sym: 'AUD/USD', meta: 'Sell order · Signal mode', pnl: '-AU$8.60', up: false },
  { sym: 'BTC/USD', meta: 'Buy order · Automated mode', pnl: '+AU$95.40', up: true },
];

const MONEY = [
  ['Smallest deposit', 'AU$250'],
  ['Ways to deposit', 'Bank transfer, debit/credit card'],
  ['Who holds your funds', 'Vertex Markets, in an account in your name'],
  ['Withdrawing funds', 'Request any time from your dashboard'],
  ['Time to withdraw', '1–3 business days'],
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
    title: 'Be at least 18 years old',
    text: 'And reside in Australia',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
    title: 'Current photo identification',
    text: 'For example, a driver licence or passport',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-7 9 7" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
    title: 'Evidence of your address',
    text: 'For example, a recent utility bill or bank statement',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
      </svg>
    ),
    title: 'An initial deposit',
    text: 'Of AU$250 or more',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'A device that can access the web',
    text: 'No app download required',
  },
];

const FAQ = [
  [
    'How does the Stakemoor Equity platform operate?',
    <p key="a">
      Stakemoor Equity relies on AI to monitor markets 24/7 and generate trade signals. You can approve every trade
      personally or allow the platform to trade automatically within your limits.
    </p>,
  ],
  [
    'Is prior trading experience necessary?',
    <p key="a">
      No. The platform is designed with beginners in mind, and your account manager assists with setting everything up.
    </p>,
  ],
  [
    'How much time is needed before I can begin?',
    <p key="a">
      Signing up takes around 2 minutes. Most users complete verification and are ready to trade within 1–2 business days.
    </p>,
  ],
  [
    'Am I able to pause the AI whenever I want?',
    <p key="a">Yes. Automated trading can be paused, or you can move to Signal mode, at any point.</p>,
  ],
  [
    'Will every AI trade be a winner?',
    <p key="a">
      No. AI enhances speed and analysis, yet some trades will still lose money. Always set limits and trade only with
      funds you can afford to lose.
    </p>,
  ],
];

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Does Stakemoor Equity Work? AI Trading Explained in 4 Steps"
        description="See how Stakemoor Equity works, from free sign-up to your first AI trade. Learn what the AI does, risk limits and deposits and withdrawals."
      />

      <PageHero
        title="How Does Stakemoor Equity Work? AI Trading Explained Simply"
        lead="Stakemoor Equity takes care of the difficult side of trading: it monitors the markets, analyses the data and identifies potential trades. You remain in charge of your funds, your limits and every setting. Here is precisely how Stakemoor Equity works, one step at a time."
        cta="Register Free in 2 Minutes"
      />

      {/* 4 steps - icon cards */}
      <section className="section">
        <div className="container">
          <h2>Begin with Stakemoor Equity in 4 Steps</h2>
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
              <h2>How the Stakemoor Equity AI Works Behind the Scenes</h2>
              <p>
                This is what takes place each time the AI searches for a trade. The cycle runs 24/7, so the platform
                keeps an eye on the markets even while you are away.
              </p>
              <ul className="check-list">
                <li>Gathers data: real-time prices, charts, volume and market news across crypto, forex, stocks and commodities.</li>
                <li>Studies patterns: machine learning models search for trends, momentum and price formations.</li>
                <li>Applies your rules: each idea passes through your risk limits and selected markets.</li>
                <li>Generates a signal: a straightforward buy or sell suggestion with a proposed entry, stop-loss and take-profit.</li>
                <li>Takes action or alerts you: in Automated mode the trade is placed. In Signal mode it awaits your approval.</li>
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
          <h2>Automated Mode Compared with Signal Mode</h2>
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
          <h2>Risk Stays Under Your Control</h2>
          <p className="lead">The AI operates solely within the rules you establish. You are free to adjust them whenever you like:</p>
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
              <h2>Inside Your Stakemoor Equity Dashboard</h2>
              <p className="lead">
                It all sits in a single, easy-to-use dashboard that runs in your browser. There is no app to download.
              </p>
              <ul className="check-list">
                {DASHBOARD.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="trades-card">
              <div className="trades-head">
                <span>Latest trades</span>
                <span style={{ color: 'var(--ok)' }}>● Real time</span>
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
          <h2>Deposits and Withdrawals Explained</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Information</th>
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
          <h2>What You Will Need Before You Begin</h2>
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
                            <h2>Ready to Find Out How Stakemoor Equity Could Work for You?</h2>
              <p className="lead">
                Register at no cost, speak with your account manager and decide whether AI trading suits your goals.
                Registration is completely free.
              </p>
              <p>
                Would you like more detail first? Read our full <Link to="/review">Stakemoor Equity Review</Link>.
              </p>
            </div>
            <RegistrationForm compact cta="Start My Free Registration" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity: Common Questions</h2>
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
