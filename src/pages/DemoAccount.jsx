import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const FEATURES = [
  ['Simulated balance', 'AU$10,000'],
  ['Live market pricing', 'Yes'],
  ['Signals from the AI', 'Yes'],
  ['Automated mode', 'Yes'],
  ['Risk controls (stop-loss, limits, kill switch)', 'Yes'],
  ['Support from your account manager', 'Yes'],
  ['How long it lasts', '30 days'],
  ['What’s included', 'The complete dashboard, just as it appears when you trade with real money.'],
];

const STEPS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 10h8M8 14h5" />
      </svg>
    ),
    title: 'Complete the registration form',
    text: 'The form is short and takes around 2 minutes.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    title: 'Verify your email address',
    text: 'A single click and your account is set up.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Choose “Demo”',
    text: 'Sign in and choose “Demo” from the top of your dashboard.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Begin practising',
    text: 'Put your virtual balance to work as you practise.',
  },
];

const DEMO_VS_LIVE = [
  ['Funds used', 'Simulated funds', 'Real money (from AU$250)'],
  ['Market prices', 'Real-time', 'Real-time'],
  ['Gains and losses', 'Simulated', 'Real'],
  ['Emotional pressure', 'Minimal', 'Genuine'],
  ['Trade execution', 'Perfect conditions', 'May involve slippage'],
  ['Ideal for', 'Learning and trying out settings', 'Real trading'],
];

const PLAN = [
  ['Days 1-3', 'Look around the dashboard, read signals and get to know each field'],
  ['Days 4-7', 'Approve trades in Signal mode, with a stop-loss on every one'],
  ['Days 8-10', 'Try out various risk settings and observe how results shift'],
  ['Days 11-14', 'Test Automated mode and practise using the kill switch'],
];

const FAQ = [
  ['Does the Stakemoor Equity demo account cost anything?', <p key="a">No. The demo account is free of charge and requires no deposit.</p>],
  [
    'How long can I use the demo account?',
    <p key="a">The demo account remains available for 30 days. Should you need longer, your account manager can extend it.</p>,
  ],
  [
    'Does the AI behave the same way in demo?',
    <p key="a">Yes. In demo, the AI draws on the same live market data and signals as it does on a live account.</p>,
  ],
  ['Is it possible to reset my demo balance?', <p key="a">Yes. You can reset the balance of your demo from the settings in your dashboard.</p>],
  [
    'Will demo results carry over to live trading?',
    <p key="a">
      No. Live trading brings real money, emotions, slippage and costs into play, so outcomes may differ.
    </p>,
  ],
];

export default function DemoAccount() {
  return (
    <>
      <Seo
        title="Stakemoor Equity Demo Account | Practise AI Trading with Virtual Funds"
        description="Try AI trading risk-free with a free Stakemoor Equity demo account. Practise with AU$10,000 in virtual funds and test Signal and Automated modes."
      />

      <PageHero
        title="Stakemoor Equity Demo Account: Try AI Trading with No Risk"
        lead="Interested in seeing how the AI trades before putting real money on the line? A free Stakemoor Equity demo account provides virtual funds, live market prices and the complete dashboard, so you can learn at your own pace with nothing at stake."
        bullets={[
          'AU$10,000 of virtual funds',
          'Live prices across crypto, forex, gold and shares',
          'Test Signal mode and Automated mode',
          'No deposit required',
        ]}
        cta="Open My Free Demo Account"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Does a Demo Trading Account Mean?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            A demo trading account allows you to practise trading with virtual money under real market conditions.
            Prices, charts and tools behave just as they do in a live account, but no real money is at risk. It is the
            safest way to learn how a platform and its AI operate before you invest.
          </div>
        </div>
      </section>

      {/* Features - fact cards + live dashboard */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What a Stakemoor Equity Demo Account Includes</h2>
              <div className="fact-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', marginTop: 22 }}>
                {FEATURES.map(([f, inc]) => (
                  <div className="fact-card" key={f}>
                    <span className="fact-label">{f}</span>
                    <span className="fact-value" style={{ fontSize: 14, fontWeight: 500, color: 'var(--muted)' }}>
                      {inc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* How to open - icon steps */}
      <section className="section">
        <div className="container">
          <h2>Steps to Open Your Demo Account</h2>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {STEPS.map((s) => (
              <div className="card" key={s.title}>
                <span className="icon-tile">{s.icon}</span>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison - table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Demo Account Compared with a Live Account</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Demo account</th>
                  <th>Live account</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_VS_LIVE.map(([row, d, l]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{d}</td>
                    <td>{l}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2-week plan - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Getting the Most from Your Demo: A 2-Week Plan</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {PLAN.map(([d, f]) => (
              <div className="fact-card" key={d}>
                <span className="fact-label">{d}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {f}
                </span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            Just starting out? Read our <Link to="/ai-trading-for-beginners">AI Trading for Beginners</Link> guide
            while you use your demo.
          </p>
        </div>
      </section>

      {/* Honesty */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What a Demo Cannot Prepare You For</h2>
              <p className="lead">
                A demo is an excellent place to learn, though it differs from live trading. When no real money is at
                stake, staying calm comes more easily. Live trades may also encounter slippage and costs that a demo
                might not fully reproduce. Once you go live, begin small and retain the settings you tested.
              </p>
            </div>
            <div className="card redflag-card">
              <h3>Keep in Mind</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                <li>Slippage can affect live trades</li>
                <li>Real costs apply when trading live</li>
                <li>Real money brings real emotions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to go live */}
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Prepared to Trade Live?</h2>
              <p className="lead">
                Once you feel confident, move to a live account with a minimum deposit of AU$250. Your account manager
                can assist you in carrying your demo settings over. Read about our{' '}
                <Link to="/risk-management-tools">Risk Management Tools</Link> before you begin.
              </p>
            </div>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr' }}>
              <div className="card">
                <span className="icon-tile">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
                  </svg>
                </span>
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  AU$250
                </span>
                <p style={{ marginBottom: 0 }}>Smallest deposit needed to trade live.</p>
              </div>
              <div className="card">
                <span className="icon-tile">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 8h10M4 12h7" />
                    <circle cx="17" cy="9" r="2.4" />
                    <circle cx="14" cy="15" r="2.4" />
                    <path d="M15 17.4H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v3" />
                  </svg>
                </span>
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  Keep your settings
                </span>
                <p style={{ marginBottom: 0 }}>Your account manager can help you transfer your demo settings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Begin Practising Today</h2>
              <p className="lead">
                Open a free Stakemoor Equity demo account in 2 minutes. No risk, no pressure, simply an easy way to
                watch AI trading at work.
              </p>
            </div>
            <RegistrationForm compact cta="Open My Free Demo Account" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Questions You Might Have</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Demo trading uses virtual funds and does not reflect real trading conditions in full. Live trading of
            crypto, forex, shares and CFDs involves high risk. Most retail clients lose money trading CFDs. You could
            lose some or all of your deposit. Past performance, including demo results, does not guarantee future
            results.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
