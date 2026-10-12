import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const FEATURES = [
  ['Virtual balance', 'AU$10,000'],
  ['Live market prices', 'Yes'],
  ['AI signals', 'Yes'],
  ['Automated mode', 'Yes'],
  ['Risk tools (stop-loss, limits, kill switch)', 'Yes'],
  ['Account manager support', 'Yes'],
  ['Time limit', '30 days'],
  ['Everything included', 'The full dashboard, exactly as it will look when you trade live.'],
];

const STEPS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 10h8M8 14h5" />
      </svg>
    ),
    title: 'Fill in the registration form',
    text: 'The short form takes about 2 minutes.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    title: 'Confirm your email address',
    text: 'One click and your account is ready.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Select “Demo”',
    text: 'Log in and select “Demo” at the top of your dashboard.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Start practising',
    text: 'Start practising with your virtual balance.',
  },
];

const DEMO_VS_LIVE = [
  ['Money used', 'Virtual funds', 'Real money (from AU$250)'],
  ['Market prices', 'Live', 'Live'],
  ['Profits and losses', 'Not real', 'Real'],
  ['Emotions', 'Low pressure', 'Real pressure'],
  ['Order fills', 'Ideal conditions', 'Can include slippage'],
  ['Best for', 'Learning and testing settings', 'Trading for real'],
];

const PLAN = [
  ['Days 1-3', 'Explore the dashboard, read signals and learn each field'],
  ['Days 4-7', 'Approve trades in Signal mode with a stop-loss on each'],
  ['Days 8-10', 'Test different risk settings and see how results change'],
  ['Days 11-14', 'Try Automated mode and practise using the kill switch'],
];

const FAQ = [
  ['Is the Stakemoor Equity demo account free?', <p key="a">Yes. The demo account is free and needs no deposit.</p>],
  [
    'How long does the demo account last?',
    <p key="a">The demo account lasts 30 days. If you need more time, your account manager can extend it.</p>,
  ],
  [
    'Does the AI work the same on demo?',
    <p key="a">Yes. The AI uses the same live market data and signals on demo as on a live account.</p>,
  ],
  ['Can I reset my demo balance?', <p key="a">Yes. You can reset your demo balance from your dashboard settings.</p>],
  [
    'Do demo results guarantee live results?',
    <p key="a">
      No. Live trading involves real money, emotions, slippage and costs, so results can be different.
    </p>,
  ],
];

export default function DemoAccount() {
  return (
    <>
      <Seo
        title="Stakemoor Equity Demo Account | Practise AI Trading with Virtual Funds"
        description="Try AI trading risk-free with a free Stakemoor Equity demo account. Practise with AU$10,000 in virtual funds, test Signal and Automated mode, then go live when you're ready."
      />

      <PageHero
        title="Stakemoor Equity Demo Account: Practise AI Trading, Risk-Free"
        lead="Want to see how the AI trades before you use real money? A free Stakemoor Equity demo account gives you virtual funds, live market prices and the full dashboard, so you can learn at your own pace with nothing to lose."
        bullets={[
          'AU$10,000 in virtual funds',
          'Real-time prices on crypto, forex, gold and shares',
          'Try Signal mode and Automated mode',
          'No deposit needed',
        ]}
        cta="Open My Free Demo Account"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is a Demo Trading Account?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            A demo trading account lets you practise trading with virtual money in real market conditions. Prices,
            charts and tools work just like a live account, but no real money is at risk. It is the safest way to
            learn how a platform and its AI work before you invest.
          </div>
        </div>
      </section>

      {/* Features — fact cards + live dashboard */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What You Get with a Stakemoor Equity Demo Account</h2>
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

      {/* How to open — icon steps */}
      <section className="section">
        <div className="container">
          <h2>How to Open Your Demo Account</h2>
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

      {/* Comparison — table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Demo Account vs Live Account</h2>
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

      {/* 2-week plan — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Make the Most of Your Demo: A 2-Week Plan</h2>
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
            New to trading? Read our <Link to="/ai-trading-for-beginners">AI Trading for Beginners</Link> guide
            alongside your demo.
          </p>
        </div>
      </section>

      {/* Honesty */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What a Demo Can’t Teach You</h2>
              <p className="lead">
                A demo is a great place to learn, but it is not the same as live trading. Without real money on the
                line, it is easier to stay calm. Live trades can also face slippage and costs that a demo may not
                fully show. When you go live, start small and keep the same settings you tested.
              </p>
            </div>
            <div className="card redflag-card">
              <h3>Remember</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                <li>Live trades can face slippage</li>
                <li>Live trading includes real costs</li>
                <li>Real money means real emotions</li>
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
              <h2>Ready to Go Live?</h2>
              <p className="lead">
                When you feel confident, switch to a live account with a minimum deposit of AU$250. Your account
                manager can help you carry your demo settings across. Read about our{' '}
                <Link to="/risk-management-tools">Risk Management Tools</Link> before you start.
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
                <p style={{ marginBottom: 0 }}>Minimum deposit to go live.</p>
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
                  Same settings
                </span>
                <p style={{ marginBottom: 0 }}>Carry your demo settings across with your account manager’s help.</p>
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
              <h2>Start Practising Today</h2>
              <p className="lead">
                Open a free Stakemoor Equity demo account in 2 minutes. No risk, no pressure, just a simple way to see
                AI trading in action.
              </p>
            </div>
            <RegistrationForm compact cta="Open My Free Demo Account" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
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
