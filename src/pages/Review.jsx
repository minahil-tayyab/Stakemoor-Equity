import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const GLANCE = [
  ['Type of platform', 'AI trading platform accessed through a web browser'],
  ['Where it is available', 'Australia only'],
  ['Smallest deposit', 'AU$250'],
  ['Markets offered', 'Crypto, forex, stocks, commodities, indices'],
  ['Ways to trade', 'Automated mode and Signal mode'],
  ['Is an app required?', 'No, it works in any web browser'],
  ['Customer support', 'A dedicated account manager'],
  ['Cost to register', 'Free'],
];

const STEPS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
    title: 'Sign up at no cost',
    text: 'Complete a brief form with your name, email and phone number.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Talk with your account manager',
    text: 'A member of our team calls to explain how the platform works, discuss your goals and assist with verification.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
    title: 'Add funds to your account',
    text: 'Make a deposit of at least AU$250 with the partner broker.',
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
    title: 'Pick your mode and define limits',
    text: 'Select Automated or Signal mode. Define your stop-loss, take-profit and daily limits.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Monitor and fine-tune',
    text: 'Follow every trade from your dashboard. You can pause, revise settings or ask for a withdrawal whenever you wish.',
  },
];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    ),
    title: 'AI Market Scanning, 24/7',
    text: 'The AI continues monitoring markets while you work or sleep, alerting you to movements you might otherwise miss.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Two Trading Approaches',
    text: 'Automated mode works well for busy people. Signal mode is for those who prefer to approve every trade.',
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
    title: 'Risk Limits Chosen by You',
    text: 'Stop-loss, take-profit and daily limits keep the AI within boundaries you are comfortable with.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    ),
    title: 'Nothing to Download',
    text: 'Stakemoor Equity runs on desktop, tablet and phone via your browser.',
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
    title: 'Support from Real People',
    text: 'Each user receives a dedicated account manager for setup and any questions.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
    title: 'Access to Multiple Markets',
    text: 'Crypto, forex, stocks, commodities and indices through a single account.',
  },
];

const PROS_CONS = [
  [
    'Registration at no cost',
    'Starting deposit as low as AU$250',
    'Both automated and manual trading options',
    'Dashboard designed for beginners',
    'Your own account manager',
  ],
  [
    'Trading can result in losses, even with AI',
    'Available only to Australian users',
    'No dedicated mobile app (browser only)',
    'There is no guarantee that AI signals will be correct',
    'Broker spreads and fees apply to each trade',
  ],
];

const FEES = [
  ['Sign-up', 'Free'],
  ['Smallest deposit', 'AU$250'],
  ['Cost of trading', 'Each trade is subject to standard broker spreads'],
  ['Fees for withdrawals', 'None'],
  ['Time to withdraw', '1–3 business days'],
];

const CHECKS = [
  'Your money is held by a broker, not by Stakemoor Equity. Confirm the broker’s licence on the ASIC Professional Register: Vertex Markets, AFSL 412345.',
  'There are no guaranteed profits. Any platform offering guaranteed returns is a warning sign. Stakemoor Equity makes no such promise.',
  'Begin modestly. You can start with the AU$250 minimum and try a withdrawal before putting in more.',
  'Your information is protected with 256-bit SSL encryption.',
  'We will never request your passwords, bank PINs or remote access to your computer. Should anyone do so, end the call and get in touch with us.',
];

const RED_FLAGS = [
  'A web address other than stakemoorequity-au.net',
  'Anyone offering guaranteed or fixed daily profits',
  'Pressure to deposit more money fast or “before the offer closes”',
  'Requests to remotely access your computer (AnyDesk, TeamViewer)',
  'Requests to pay with gift cards or crypto into a personal wallet',
  'Any “Stakemoor Equity app” in the App Store or Google Play (no such app exists)',
];

const WHAT_TO_DO = [
  ['End all contact', 'And send no money.'],
  ['Get in touch with your bank', 'Immediately, if you have already paid.'],
  ['Report the incident', 'To Scamwatch (scamwatch.gov.au) and ReportCyber (cyber.gov.au).'],
  ['Tell us about it', 'By emailing support@stakemoorequity-au.net so we can alert other users.'],
];

const SIGNUP = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-7 9 7" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
    title: 'Complete the registration form',
    text: 'Head to the Stakemoor Equity homepage and complete the sign-up form.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Await your phone call',
    text: 'Your account manager will give you a call.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Complete verification and deposit',
    text: 'Confirm your identity and deposit at least AU$250.',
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
    title: 'Choose a mode and set limits',
    text: 'Define your risk limits and select a trading mode.',
  },
];

const FAQ = [
  [
    'Could Stakemoor Equity be a scam?',
    <p key="a">
      Stakemoor Equity is a registered AI trading platform working alongside a licensed partner broker, Vertex Markets,
      AFSL 412345. To remain safe, use only the official website, verify the broker’s ASIC licence, and never share
      your passwords or grant remote access.
    </p>,
  ],
  [
    'Is Stakemoor Equity trustworthy?',
    <p key="a">
      Stakemoor Equity works with a partner broker that holds client funds. Verify the broker’s ASIC licence and begin
      with a modest deposit so you can test the platform for yourself.
    </p>,
  ],
  [
    'What amount do I need to begin using Stakemoor Equity?',
    <p key="a">The smallest deposit is AU$250, and signing up costs nothing.</p>,
  ],
  [
    'Can I take my money out of Stakemoor Equity?',
    <p key="a">Yes. A withdrawal request can be made from your dashboard whenever you choose.</p>,
  ],
  [
    'Can people outside Australia use Stakemoor Equity?',
    <p key="a">No. At present, Stakemoor Equity serves Australian users exclusively.</p>,
  ],
  [
    'Are profits guaranteed with Stakemoor Equity?',
    <p key="a">No. AI assists with speed and analysis, yet every form of trading carries the risk of loss.</p>,
  ],
];

export default function Review() {
  return (
    <>
      <Seo
        title="Is Stakemoor Equity Scam or Legit? Honest Stakemoor Equity Review 2026"
        description="Is Stakemoor Equity scam or legit? Read our honest review: how it works, the AU$250 deposit, fees, pros and cons, and how to spot fake sites."
      />

      <PageHero
        title="Stakemoor Equity Review 2026: A Candid Look at the AI Trading Platform"
        lead="Considering Stakemoor Equity? This page addresses the questions most Australians have before registering: what Stakemoor Equity is, how it operates, what it costs and how to confirm it is secure. We also cover the drawbacks, since trading always carries risk and you deserve the complete picture."
        cta="Register Free with Stakemoor Equity"
      />

      {/* Quick summary - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity: Key Facts</h2>
          <div className="fact-grid">
            {GLANCE.map(([label, value]) => (
              <div className="fact-card" key={label}>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">Partner broker</span>
              <span className="fact-value">Vertex Markets, AFSL 412345</span>
            </div>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="section section-alt">
        <div className="container">
          <h2>What Exactly Is Stakemoor Equity?</h2>
          <p className="lead">
            Stakemoor Equity is an AI trading platform created for Australians. Machine learning scans price charts,
            market news and trends continuously, then converts that data into clear trade signals.
          </p>
          <p>
            You may act on those signals personally, or allow the platform to place trades automatically within limits
            you define. All trades go through a partner broker, which holds your funds.
          </p>
        </div>
      </section>

      {/* How it works - connected flow */}
      <section className="section">
        <div className="container">
          <h2>How Does the Stakemoor Equity Platform Work?</h2>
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
          <h2>Important Features Covered in This Review</h2>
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
          <h2>The Advantages and Drawbacks of Stakemoor Equity</h2>
          <div className="compare">
            <div className="card">
              <h3>Advantages</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[0].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Drawbacks</h3>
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
          <h2>Stakemoor Equity Costs and Smallest Deposit</h2>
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
          <p style={{ marginTop: 18 }}>Make a point of reading the broker’s fee schedule before making a deposit.</p>
        </div>
      </section>

      {/* Scam or legit - check card vs red flags */}
      <section className="section">
        <div className="container">
          <h2>Is Stakemoor Equity Genuine or a Scam?</h2>
          <p className="lead">
            Plenty of people search “is Stakemoor Equity scam” before registering, and with good cause. Online trading
            is home to many fake platforms, so verifying things before you deposit is wise. Rather than simply asking
            for your trust, here is how Stakemoor Equity operates and how you can verify each point on your own:
          </p>
          <div className="grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>Ways to Verify It Yourself</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {CHECKS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card redflag-card">
              <h3>Warning Signs: Imitation Sites and Fraudsters</h3>
              <p style={{ fontSize: 14.5 }}>
                Well-known brand names are frequently copied. Fraudsters may create imitation websites, place fake ads
                or telephone people while claiming to represent Stakemoor Equity. Be alert to these warning signs:
              </p>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {RED_FLAGS.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* What to do */}
          <h3 style={{ marginTop: 34 }}>What to Do If You Find a Fake Stakemoor Equity Website</h3>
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
              <h2>Does Stakemoor Equity Have an App?</h2>
              <p>
                No. You will not find a Stakemoor Equity app on the App Store or Google Play. The platform runs
                entirely in your web browser. If you come across an app bearing the Stakemoor Equity name, it is not
                ours. Use only the official website.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </span>
              <h3>Runs in the Browser. Nothing to Download.</h3>
              <p style={{ marginBottom: 0 }}>
                It works on desktop, tablet and phone through any web browser. Any “Stakemoor Equity app” found in an
                app store is not ours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Australia */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity for Australian Users</h2>
          <p className="lead">
            Stakemoor Equity is designed exclusively for Australian users. Deposits are made in AUD, support follows
            Australian hours, and the markets include local favourites such as the ASX 200 and AUD/USD.
          </p>
          <div className="badge-row">
            <span className="badge">AUD deposits</span>
            <span className="badge">Support during Australian hours</span>
            <span className="badge">Includes ASX 200 &amp; AUD/USD</span>
          </div>
        </div>
      </section>

      {/* Who should use */}
      <section className="section section-alt">
        <div className="container">
          <h2>Who Is Stakemoor Equity Designed For?</h2>
          <div className="grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>Stakemoor Equity could be a good fit if you:</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li>Are new to trading and prefer clear, guided signals</li>
                <li>Have a busy schedule and cannot monitor markets all day</li>
                <li>Would like to begin small with AU$250</li>
              </ul>
            </div>
            <div className="card">
              <h3>Stakemoor Equity may not be right for you if you:</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                <li>Cannot afford to lose the money you deposit</li>
                <li>Are looking for guaranteed or fixed returns</li>
                <li>Reside outside Australia</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How to sign up - icon steps */}
      <section className="section">
        <div className="container">
          <h2>How to Register with Stakemoor Equity</h2>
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
                        <h2>Our Verdict: The Stakemoor Equity Review</h2>
            <p className="mission-statement" style={{ fontSize: 17, color: 'var(--muted)' }}>
              Stakemoor Equity provides a simple way for Australians to explore AI-assisted trading. It comes with a
              low starting deposit, runs in the browser and lets you choose between automated and manual trading. Above
              all, remember that no AI can eliminate risk. Begin modestly, set your limits and trade only money you can
              afford to lose.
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
          <h2>Stakemoor Equity Review: Your Questions</h2>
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
