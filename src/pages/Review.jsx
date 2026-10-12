import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const GLANCE = [
  ['Platform type', 'Browser-based AI trading platform'],
  ['Available in', 'Australia only'],
  ['Minimum deposit', 'AU$250'],
  ['Markets', 'Crypto, forex, stocks, commodities, indices'],
  ['Trading modes', 'Automated mode and Signal mode'],
  ['App needed?', 'No, it runs in any web browser'],
  ['Support', 'Dedicated account manager'],
  ['Registration fee', 'Free'],
];

const STEPS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
    title: 'Register for free',
    text: 'Fill in a short form with your name, email and phone number.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Speak with your account manager',
    text: 'A team member calls to explain the platform, check your goals and help with verification.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
    title: 'Fund your account',
    text: 'Deposit a minimum of AU$250 with the partner broker.',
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
    title: 'Choose your mode and set limits',
    text: 'Pick Automated or Signal mode. Set your stop-loss, take-profit and daily limits.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Track and adjust',
    text: 'Watch every trade on your dashboard. Pause, change settings or request a withdrawal at any time.',
  },
];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    ),
    title: '24/7 AI Market Scanning',
    text: 'The AI keeps watching markets while you work or sleep, so you get alerts on moves you might miss.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Two Ways to Trade',
    text: 'Automated mode suits busy people. Signal mode suits those who want to approve every trade.',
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
    title: 'Risk Controls You Set',
    text: 'Stop-loss, take-profit and daily limits keep the AI inside your comfort zone.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    ),
    title: 'No App Download',
    text: 'Stakemoor Equity works on desktop, tablet and phone through your browser.',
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
    title: 'Human Support',
    text: 'Every user gets a dedicated account manager for setup and questions.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
    title: 'Multi-Market Access',
    text: 'Crypto, forex, stocks, commodities and indices from one account.',
  },
];

const PROS_CONS = [
  [
    'Free registration',
    'Low AU$250 starting deposit',
    'Automated and manual options',
    'Beginner-friendly dashboard',
    'Personal account manager',
  ],
  [
    'Trading can lose money, even with AI',
    'Australian users only',
    'No native mobile app (browser only)',
    'AI signals are not guaranteed to be right',
    'Broker spreads/fees apply to trades',
  ],
];

const FEES = [
  ['Registration', 'Free'],
  ['Minimum deposit', 'AU$250'],
  ['Trading costs', 'Standard broker spreads apply to each trade'],
  ['Withdrawal fees', 'None'],
  ['Withdrawal time', '1–3 business days'],
];

const CHECKS = [
  'Funds are held by a broker, not Stakemoor Equity. Check the broker’s licence on the ASIC Professional Register: Vertex Markets, AFSL 412345.',
  'No guaranteed profits. Any platform that promises guaranteed returns is a red flag. Stakemoor Equity does not.',
  'Start small. You can begin with the AU$250 minimum and test a withdrawal before adding more.',
  'Your data is encrypted with 256-bit SSL.',
  'We will never ask for your passwords, bank PINs or remote access to your computer. If anyone does, hang up and contact us.',
];

const RED_FLAGS = [
  'A website address that is not stakemoorequity-au.net',
  'Anyone promising guaranteed or fixed daily profits',
  'Pressure to deposit more money quickly or “before the offer ends”',
  'Requests for remote access to your computer (AnyDesk, TeamViewer)',
  'Payment requests in gift cards or crypto to a personal wallet',
  'A “Stakemoor Equity app” on the App Store or Google Play (we do not have one)',
];

const WHAT_TO_DO = [
  ['Stop all contact', 'And do not send any money.'],
  ['Contact your bank', 'Straight away if you have already paid.'],
  ['Report it', 'To Scamwatch (scamwatch.gov.au) and ReportCyber (cyber.gov.au).'],
  ['Let us know', 'At support@stakemoorequity-au.net so we can warn other users.'],
];

const SIGNUP = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-7 9 7" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
    title: 'Fill in the registration form',
    text: 'Go to the Stakemoor Equity homepage and fill in the registration form.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Wait for your call',
    text: 'Wait for a call from your account manager.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Verify and deposit',
    text: 'Verify your identity and deposit AU$250 or more.',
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
    title: 'Set limits and pick a mode',
    text: 'Set your risk limits and pick a trading mode.',
  },
];

const FAQ = [
  [
    'Is Stakemoor Equity scam?',
    <p key="a">
      Stakemoor Equity is a registered AI trading platform that works with a licensed partner broker Vertex Markets,
      AFSL 412345. To stay safe, only use the official website, check the broker’s ASIC licence and never share
      passwords or give remote access.
    </p>,
  ],
  [
    'Is Stakemoor Equity legit?',
    <p key="a">
      Stakemoor Equity works with a partner broker that holds client funds. Check the broker’s ASIC licence and start
      with a small deposit to test it yourself.
    </p>,
  ],
  [
    'How much do I need to start with Stakemoor Equity?',
    <p key="a">The minimum deposit is AU$250. Registration is free.</p>,
  ],
  [
    'Can I withdraw my money from Stakemoor Equity?',
    <p key="a">Yes. You can request a withdrawal from your dashboard at any time.</p>,
  ],
  [
    'Is Stakemoor Equity available outside Australia?',
    <p key="a">No. Stakemoor Equity currently serves Australian users only.</p>,
  ],
  [
    'Does Stakemoor Equity guarantee profits?',
    <p key="a">No. AI helps with speed and analysis, but all trading carries risk of loss.</p>,
  ],
];

export default function Review() {
  return (
    <>
      <Seo
        title="Is Stakemoor Equity Scam or Legit? Honest Stakemoor Equity Review 2026"
        description="Is Stakemoor Equity scam or legit? Read our honest Stakemoor Equity review: how it works, the AU$250 deposit, fees, pros and cons, and how to spot fake Stakemoor Equity sites."
      />

      <PageHero
        title="Stakemoor Equity Review 2026: An Honest Look at the AI Trading Platform"
        lead="Thinking about trying Stakemoor Equity? This page answers the questions most Australians ask before they sign up: what Stakemoor Equity is, how it works, what it costs, and how to check it is safe. We also share the downsides, because trading always carries risk and you deserve the full picture."
        cta="Register Free with Stakemoor Equity"
      />

      {/* Quick summary - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity at a Glance</h2>
          <div className="fact-grid">
            {GLANCE.map(([label, value]) => (
              <div className="fact-card" key={label}>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">Broker partner</span>
              <span className="fact-value">Vertex Markets, AFSL 412345</span>
            </div>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="section section-alt">
        <div className="container">
          <h2>What Is Stakemoor Equity?</h2>
          <p className="lead">
            Stakemoor Equity is an AI trading platform built for Australians. It uses machine learning to scan price
            charts, market news and trends around the clock. It then turns that data into clear trade signals.
          </p>
          <p>
            You can act on those signals yourself, or let the platform place trades automatically within limits you
            set. Trades are placed through a partner broker, which holds your funds.
          </p>
        </div>
      </section>

      {/* How it works - connected flow */}
      <section className="section">
        <div className="container">
          <h2>How Does Stakemoor Equity Work?</h2>
          <div className="flow" style={{ marginTop: 22 }}>
            {STEPS.map((s) => (
              <div className="flow-step" key={s.title}>
                <span className="flow-num">{s.icon}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p style={{ marginBottom: 0 }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key features - icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Key Features in This Stakemoor Equity Review</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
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

      {/* Pros and cons */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity Pros and Cons</h2>
          <div className="compare">
            <div className="card">
              <h3>Pros</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[0].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Cons</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[1].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fees - fact cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Stakemoor Equity Fees and Minimum Deposit</h2>
          <div className="fact-grid">
            {FEES.slice(0, 4).map(([label, value]) => (
              <div className="fact-card" key={label}>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">{FEES[4][0]}</span>
              <span className="fact-value">{FEES[4][1]}</span>
            </div>
          </div>
          <p style={{ marginTop: 18 }}>Always read the broker’s fee schedule before you deposit.</p>
        </div>
      </section>

      {/* Scam or legit - check card vs red flags */}
      <section className="section">
        <div className="container">
          <h2>Is Stakemoor Equity Scam or Legit?</h2>
          <p className="lead">
            Many people search “is Stakemoor Equity scam” before signing up, and for a good reason. Online trading has
            many fake platforms, and checking before you deposit is smart. Instead of asking you to just trust us, here
            is how Stakemoor Equity works and how you can check every point yourself:
          </p>
          <div className="grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>How to Check It Yourself</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {CHECKS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card redflag-card">
              <h3>Warning Signs: Fake Sites and Impersonators</h3>
              <p style={{ fontSize: 14.5 }}>
                Popular brand names often get copied. Scammers may build clone websites, run fake ads or call people
                while pretending to be from Stakemoor Equity. Watch for these red flags:
              </p>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {RED_FLAGS.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* What to do */}
          <h3 style={{ marginTop: 34 }}>What to Do If You Spot a Fake Stakemoor Equity Site</h3>
          <div className="grid-4" style={{ marginTop: 18 }}>
            {WHAT_TO_DO.map(([title, text]) => (
              <div className="card" key={title}>
                <h3 style={{ fontSize: 16.5 }}>{title}</h3>
                <p style={{ marginBottom: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App - split with callout */}
      <section className="section section-alt" id="app">
        <div className="container">
          <div className="split">
            <div>
              <h2>Is There a Stakemoor Equity App?</h2>
              <p>
                No. There is no Stakemoor Equity app to download from the App Store or Google Play. Stakemoor Equity
                runs fully in your web browser. If you see an app using the Stakemoor Equity name, it is not ours. Only
                use the official website.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </span>
              <h3>Browser Only. No Downloads.</h3>
              <p style={{ marginBottom: 0 }}>
                Works on desktop, tablet and phone through any web browser. Any “Stakemoor Equity app” you see in an
                app store is not ours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Australia */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity in Australia</h2>
          <p className="lead">
            Stakemoor Equity is built for Australian users only. Deposits are in AUD, support runs on Australian hours,
            and markets include local favourites like the ASX 200 and AUD/USD.
          </p>
          <div className="badge-row">
            <span className="badge">Deposits in AUD</span>
            <span className="badge">Support on Australian hours</span>
            <span className="badge">ASX 200 &amp; AUD/USD included</span>
          </div>
        </div>
      </section>

      {/* Who should use */}
      <section className="section section-alt">
        <div className="container">
          <h2>Who Should Use Stakemoor Equity?</h2>
          <div className="grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>Stakemoor Equity may suit you if you:</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li>Are new to trading and want simple, guided signals</li>
                <li>Are busy and can’t watch markets all day</li>
                <li>Want to start small with AU$250</li>
              </ul>
            </div>
            <div className="card">
              <h3>Stakemoor Equity may not suit you if you:</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                <li>Can’t afford to lose the money you deposit</li>
                <li>Want guaranteed or fixed returns</li>
                <li>Live outside Australia</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How to sign up - icon steps */}
      <section className="section">
        <div className="container">
          <h2>How to Sign Up with Stakemoor Equity</h2>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {SIGNUP.map((s) => (
              <div className="card" key={s.title}>
                <span className="icon-tile">{s.icon}</span>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final verdict */}
      <section className="section section-alt">
        <div className="container">
          <div className="mission-panel">
                        <h2>Final Verdict: Our Stakemoor Equity Review</h2>
            <p className="mission-statement" style={{ fontSize: 17, color: 'var(--muted)' }}>
              Stakemoor Equity offers an easy way for Australians to try AI-assisted trading. It has a low starting
              deposit, works in the browser, and gives you a choice between automated and manual trading. The main
              thing to remember is that no AI can remove risk. Start small, set your limits, and only trade money you
              can afford to lose.
            </p>
            <Link to="/" className="btn" style={{ marginTop: 10 }}>
              Create My Free Stakemoor Equity Account
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity Review FAQs</h2>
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
