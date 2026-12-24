import Link from 'next/link';
import Seo from '../components/Seo';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import FloatingIcons from '../components/FloatingIcons';
import LiveTicker from '../components/LiveTicker';
import LiveDashboard from '../components/LiveDashboard';
import sarahPhoto from '../assets/testimonials/sarah.jpg';
import jamesPhoto from '../assets/testimonials/james.jpg';
import priyaPhoto from '../assets/testimonials/priya.jpg';

const TRUST = [
  'Begin with just AU$250 - a modest, sensible first step',
  'Nothing to download - it runs in any web browser',
  'Bank-grade encryption - your information remains secure',
  'Help during Australian hours - genuine support whenever you need it',
];

const MARKETS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
      </svg>
    ),
    title: 'Crypto',
    text: 'Buy and sell Bitcoin, Ethereum and other well-known coins. The AI follows rapid price moves that are difficult to track manually.',
    to: '/ai-crypto-trading',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Forex',
    text: 'Watch leading pairs such as AUD/USD and EUR/USD. Signals are timed around the Sydney, London and New York sessions.',
    to: '/ai-forex-trading',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 20V12M12 20V5M19 20v-7" />
      </svg>
    ),
    title: 'Stocks',
    text: 'Stay across major companies at home and abroad. The AI highlights shifts in trends and out-of-the-ordinary volume.',
    to: '/ai-stock-trading',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c3 4 7 6.5 7 11a7 7 0 1 1-14 0c0-4.5 4-7 7-11z" />
      </svg>
    ),
    title: 'Commodities',
    text: 'Gold, oil and other raw materials tend to react to global news. The AI helps you notice those changes early.',
    to: '/ai-gold-trading',
  },
];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    ),
    title: 'AI Market Monitoring',
    text: 'Reviews thousands of price changes every minute, around the clock.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Straightforward Trade Signals',
    text: 'Easy-to-follow buy or sell suggestions, each with the reasoning behind it.',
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
    title: 'Risk Management Tools',
    text: 'Choose stop-loss and take-profit levels ahead of every trade.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M12 7v5" />
        <circle cx="12" cy="15.5" r="0.5" />
      </svg>
    ),
    title: 'Live Alerts',
    text: 'Receive a heads-up when a market on your watchlist begins to shift.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Simple Dashboard',
    text: 'View your balance, active trades and performance all in one place.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'Runs on Every Device',
    text: 'Access it through the browser on your laptop, tablet or phone.',
  },
];

const WHY_AU = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Australian time zones',
    text: 'Support and alerts are timed around your day, from Perth to Brisbane.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
      </svg>
    ),
    title: 'Built for AUD',
    text: 'Your account is shown in Australian dollars, and adding funds is straightforward.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    title: 'Focus on Australia',
    text: 'Coverage takes in the ASX along with AUD currency pairs.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H8l-4 4z" />
        <path d="M8 8h8M8 11h5" />
      </svg>
    ),
    title: 'Everyday Language',
    text: 'No complicated terminology. Each signal is simple to follow.',
  },
];

const COMPARE = [
  ['Time spent watching markets', 'A few hours each day', '24/7'],
  ['Markets available', 'Typically one or two', 'Crypto, forex, stocks and commodities'],
  ['What drives decisions', 'Instinct and headlines', 'Price data and market patterns'],
  ['Emotional influence', 'Significant', 'Lower'],
  ['Time required', 'Hours of research', 'A few minutes reviewing signals'],
  ['Who makes the final call', 'You', 'You, as well'],
];

const SAFETY = [
  ['Data encryption', 'Every personal detail is safeguarded by SSL encryption.'],
  ['Account security', 'Sign-in safeguards keep your account confidential.'],
  ['Open terms', 'There are no hidden charges. Our terms, privacy policy and risk disclosure are simple to locate.'],
  ['Control remains yours', 'The AI makes suggestions. You make the choices. No trade happens outside your settings.'],
];

const TESTIMONIALS = [
  {
    photo: sarahPhoto,
    quote: 'I find the signals simple to follow, and I never feel pushed into a trade. It works around my daily routine.',
    name: 'Sarah',
    city: 'Melbourne, VIC',
  },
  {
    photo: jamesPhoto,
    quote: 'I had never traded before. My account manager guided me through each stage, and I began with a small amount.',
    name: 'James',
    city: 'Brisbane, QLD',
  },
  {
    photo: priyaPhoto,
    quote: 'I appreciate that it works in the browser and keeps me informed while I am at work. Taking money out has been easy as well.',
    name: 'Priya',
    city: 'Perth, WA',
  },
];

const FAQ = [
  [
    'Can Australians use Stakemoor Equity AI?',
    <p key="a">
      Yes. Stakemoor Equity AI is designed for Australians and is available in every state and territory.
    </p>,
  ],
  ['How much do I need to deposit to begin?', <p key="a">Trading starts from AU$250.</p>],
  [
    'Does Stakemoor Equity offer an app?',
    <p key="a">
      Nothing needs to be downloaded. Stakemoor Equity AI works in your web browser on any phone, tablet or computer.
    </p>,
  ],
  [
    'Is prior trading experience necessary?',
    <p key="a">
      Not at all. Each signal includes a plain explanation, and an account manager is available to help you begin.
    </p>,
  ],
  [
    'Is Stakemoor Equity AI trustworthy?',
    <p key="a">
      Stakemoor Equity AI is a genuine platform offering secure registration, transparent terms and a complete risk
      disclosure. As with all trading, your capital is at risk.
    </p>,
  ],
  [
    'How does the AI decide which trades to suggest?',
    <p key="a">
      It examines price history, trends and market volume to identify patterns. From there, it presents trade ideas
      that you are free to accept or disregard.
    </p>,
  ],
  [
    'Am I able to withdraw my funds?',
    <p key="a">Yes. A withdrawal can be requested from your dashboard whenever you like.</p>,
  ],
  [
    'How much time does registration take?',
    <p key="a">Under two minutes. Simply complete the form near the top of this page.</p>,
  ],
];

export default function Home() {
  return (
    <>
      <Seo
        title="Stakemoor Equity AI | AI Trading Platform in Australia from AU$250"
        description="Stakemoor Equity AI is a browser-based AI trading platform for Australians. Trade crypto, forex, stocks and commodities with AI insights from AU$250."
      />

      {/* Hero + registration form */}
      <div className="hero">
        <FloatingIcons />
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="tag">Designed for Australia</span>
              <h1>The AI Trading Platform Australians Can Rely On</h1>
              <p className="lead">
                A clear and simple AI trading platform made for Australians. It watches the markets, points out
                opportunities and lets you make the final decision.
              </p>
              <div className="hero-cta-row">
                <a href="#register" className="btn">
                  Get Started Free
                </a>
                <Link href="/how-it-works" className="btn btn-outline">
                  See How It Works
                </Link>
              </div>
            </div>
            <RegistrationForm
              compact
              title="Create Your Free Account"
              subtitle={null}
              cta="Get Started Free"
              note="Free sign-up · Takes under 2 minutes · Secure registration"
            />
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="trust-bar">
        <div className="container">
          {TRUST.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* What is Stakemoor Equity AI */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>What Exactly Is Stakemoor Equity AI?</h2>
              <p className="lead">
                Stakemoor Equity AI is an online trading platform created for Australians. Artificial intelligence
                scans the crypto, forex, stock and commodity markets, then presents trade ideas grounded in real price
                data. The choice of what to act on is yours. No app download is required, and accounts can be opened
                from AU$250.
              </p>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* How it works - 3 steps */}
      <section className="section section-alt">
        <div className="container">
          <h2>Get Underway in 3 Easy Steps</h2>
          <div className="steps" style={{ marginTop: 22 }}>
            <div className="step">
              <h3>Step 1 - Register at No Cost</h3>
              <p>Complete the brief form with your name, email and phone number. The whole process takes under two minutes.</p>
            </div>
            <div className="step">
              <h3>Step 2 - Add Funds</h3>
              <p>
                Deposit AU$250 or more with a payment method you prefer. Your account manager is on hand to guide you.
              </p>
            </div>
            <div className="step">
              <h3>Step 3 - Trade with AI Assistance</h3>
              <p>
                The AI monitors the markets and points out opportunities. You look them over, set your limits and choose
                when to trade.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 30 }}>
            <a href="#register" className="btn">
              Start Step 1 Now
            </a>
          </div>
        </div>
      </section>

      {/* Markets - one platform, four markets */}
      <section className="section">
        <div className="container">
          <h2>A Single Platform, Four Markets</h2>
          <LiveTicker />
          <div className="grid-4" style={{ marginTop: 22 }}>
            {MARKETS.map((m) => (
              <Link className="card" href={m.to} key={m.title} style={{ color: 'var(--text)' }}>
                <span className="icon-tile">{m.icon}</span>
                <h3>{m.title}</h3>
                <p style={{ marginBottom: 0 }}>{m.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="section section-alt">
        <div className="container">
          <h2>Features That Simplify Trading</h2>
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

      {/* Why Australians choose */}
      <section className="section">
        <div className="container">
          <h2>Designed Around the Australian Way of Trading</h2>
          <p className="lead">
            Many trading tools are designed around US or European hours. Stakemoor Equity AI is built for everyday life
            in Australia.
          </p>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {WHY_AU.map((w) => (
              <div className="card" key={w.title}>
                <span className="icon-tile">{w.icon}</span>
                <h3>{w.title}</h3>
                <p style={{ marginBottom: 0 }}>{w.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            That is why an increasing number of people want an AI trading platform that understands Australia, rather
            than one designed for another market.
          </p>
        </div>
      </section>

      {/* AI vs manual trading */}
      <section className="section section-alt">
        <div className="container">
          <h2>AI-Assisted Trading Compared with Trading Solo</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Trading by Hand</th>
                  <th>Stakemoor Equity AI</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, manual, ai]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{manual}</td>
                    <td>{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Safe */}
      <section className="section">
        <div className="container">
          <h2>Can You Use Stakemoor Equity AI with Confidence?</h2>
          <p className="lead">We understand that trust is essential before you register. Here is how we keep you protected:</p>
          <div style={{ marginTop: 22 }}>
            {SAFETY.map(([title, text]) => (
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
          <p style={{ marginTop: 18 }}>
            Stakemoor Equity AI is a legitimate AI trading platform in Australia that places honesty above all. Trading
            always involves risk, and we will never claim that profits are guaranteed.
          </p>
          <div className="hero-cta-row" style={{ marginTop: 6 }}>
            <a href="#register" className="btn">
              Open My Free Account
            </a>
            <a href="https://vectorai360.com/" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              Visit VectorAI 360
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <h2>Hear from Our Users</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {TESTIMONIALS.map((t) => (
              <div className="card" key={t.name}>
                <div className="t-head">
                  <img className="tphoto" src={t.photo.src} alt={t.name} loading="lazy" width="128" height="128" />
                  <div>
                    <div className="tstars" aria-label="5 star rating">
                      ★★★★★
                    </div>
                    <p className="tname">
                      {t.name} <span className="tcity">, {t.city}</span>
                    </p>
                  </div>
                </div>
                <p className="tquote">“{t.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Questions, Answered</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Trading crypto, forex, stocks and commodities involves significant risk and may not suit every investor.
            You may lose some or all of your capital. Past performance does not guarantee future results. Only trade
            with money you can afford to lose.
          </RiskBox>
        </div>
      </section>

      {/* Final CTA + repeat form */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Ready to Explore a Smarter AI Trading Platform in Australia?</h2>
              <p className="lead">
                Join Stakemoor Equity AI today. Registration costs nothing, you can begin from AU$250, and the AI can
                handle the demanding market research on your behalf.
              </p>
            </div>
            <RegistrationForm compact cta="Create My Free Account" />
          </div>
        </div>
      </section>
    </>
  );
}
