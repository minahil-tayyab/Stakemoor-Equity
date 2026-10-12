import { Link } from 'react-router-dom';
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
  'Start from AU$250 - a small, sensible first step',
  'No app needed - works in any web browser',
  'Bank-level encryption - your details stay protected',
  'Support on Aussie hours - real help when you need it',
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
    text: 'Trade Bitcoin, Ethereum and other popular coins. The AI tracks fast price swings that are hard to follow by hand.',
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
    text: 'Follow major pairs like AUD/USD and EUR/USD. Signals are timed with the Sydney, London and New York sessions in mind.',
    to: '/ai-forex-trading',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 20V12M12 20V5M19 20v-7" />
      </svg>
    ),
    title: 'Stocks',
    text: 'Keep an eye on big names from Australia and overseas. The AI flags trend changes and unusual volume.',
    to: '/ai-stock-trading',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c3 4 7 6.5 7 11a7 7 0 1 1-14 0c0-4.5 4-7 7-11z" />
      </svg>
    ),
    title: 'Commodities',
    text: 'Gold, oil and other raw materials often move with world news. The AI helps you spot those shifts early.',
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
    title: 'AI Market Scanning',
    text: 'Checks thousands of price movements every minute, day and night.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Clear Trade Signals',
    text: 'Simple buy or sell ideas with the reason behind each one.',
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
    title: 'Risk Controls',
    text: 'Set stop-loss and take-profit levels before you trade.',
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
    text: 'Get notified when a market you follow starts to move.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 17h8" />
      </svg>
    ),
    title: 'Easy Dashboard',
    text: 'See your balance, open trades and results on one screen.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'Works on Any Device',
    text: 'Use it on your laptop, tablet or phone browser.',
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
    title: 'Aussie time zones',
    text: 'Alerts and support fit your day, from Perth to Brisbane.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
      </svg>
    ),
    title: 'AUD-friendly',
    text: 'See your account in Australian dollars and fund it with ease.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    title: 'Local focus',
    text: 'Market coverage includes the ASX and AUD currency pairs.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H8l-4 4z" />
        <path d="M8 8h8M8 11h5" />
      </svg>
    ),
    title: 'Plain English',
    text: 'No heavy jargon. Every signal is easy to understand.',
  },
];

const COMPARE = [
  ['Market watching', 'A few hours a day', '24/7'],
  ['Markets covered', 'Usually one or two', 'Crypto, forex, stocks, commodities'],
  ['Decision basis', 'Gut feel and news', 'Price data and patterns'],
  ['Emotional bias', 'High', 'Reduced'],
  ['Time needed', 'Hours of research', 'Minutes to review signals'],
  ['Final decision', 'You', 'Still you'],
];

const SAFETY = [
  ['Encrypted data', 'All personal details are protected with SSL encryption.'],
  ['Secure accounts', 'Login protection keeps your account private.'],
  ['Clear terms', 'No hidden fees. Our terms, privacy policy and risk disclosure are easy to find.'],
  ['You stay in control', 'The AI suggests. You decide. Nothing is traded without your settings.'],
];

const TESTIMONIALS = [
  {
    photo: sarahPhoto,
    quote: 'The signals are easy to follow and I never feel rushed into a trade. It just fits around my day.',
    name: 'Sarah',
    city: 'Melbourne, VIC',
  },
  {
    photo: jamesPhoto,
    quote: 'I had no trading experience at all. The account manager walked me through everything, and I started small.',
    name: 'James',
    city: 'Brisbane, QLD',
  },
  {
    photo: priyaPhoto,
    quote: 'I like that it runs in the browser and keeps me updated while I am at work. Withdrawals have been simple too.',
    name: 'Priya',
    city: 'Perth, WA',
  },
];

const FAQ = [
  [
    'Is Stakemoor Equity AI available in Australia?',
    <p key="a">
      Yes. Stakemoor Equity AI is built for Australian users and works in every state and territory.
    </p>,
  ],
  ['What is the minimum deposit?', <p key="a">You can start trading from AU$250.</p>],
  [
    'Is there a Stakemoor Equity app?',
    <p key="a">
      No download is needed. Stakemoor Equity AI runs in your web browser on any phone, tablet or computer.
    </p>,
  ],
  [
    'Do I need trading experience?',
    <p key="a">
      No. Signals come with simple explanations, and an account manager can help you get started.
    </p>,
  ],
  [
    'Is Stakemoor Equity AI legit?',
    <p key="a">
      Stakemoor Equity AI is a real platform with secure sign-up, clear terms and a full risk disclosure. As with
      any trading, your capital is at risk.
    </p>,
  ],
  [
    'How does the AI choose trades?',
    <p key="a">
      It studies price history, trends and market volume to spot patterns. It then shows you trade ideas you can
      accept or ignore.
    </p>,
  ],
  [
    'Can I withdraw my money?',
    <p key="a">Yes. You can request a withdrawal from your dashboard at any time.</p>,
  ],
  [
    'How long does sign-up take?',
    <p key="a">Less than two minutes. Just fill in the form at the top of this page.</p>,
  ],
];

export default function Home() {
  return (
    <>
      <Seo
        title="Stakemoor Equity AI | AI Trading Platform in Australia from AU$250"
        description="Stakemoor Equity AI is a browser-based AI trading platform for Australians. Trade crypto, forex, stocks and commodities with AI market insights. Start from AU$250."
      />

      {/* Hero + registration form */}
      <div className="hero">
        <FloatingIcons />
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="tag">Made for Australia</span>
              <h1>The AI Trading Platform Australia Can Count On</h1>
              <p className="lead">
                A straightforward AI trading platform for Australians. It studies the markets, highlights
                opportunities, and leaves the final call to you.
              </p>
              <div className="hero-cta-row">
                <a href="#register" className="btn">
                  Get Started Free
                </a>
                <Link to="/how-it-works" className="btn btn-outline">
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
              <h2>What Is Stakemoor Equity AI?</h2>
              <p className="lead">
                Stakemoor Equity AI is an online trading platform built for people in Australia. It uses artificial
                intelligence to scan crypto, forex, stock and commodity markets, then shows you trade ideas based on
                real price data. You choose what to act on. There is no app to download, and you can open an account
                from AU$250.
              </p>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* How it works — 3 steps */}
      <section className="section section-alt">
        <div className="container">
          <h2>Get Started in 3 Simple Steps</h2>
          <div className="steps" style={{ marginTop: 22 }}>
            <div className="step">
              <h3>Step 1 - Sign Up Free</h3>
              <p>Fill in the short form with your name, email and phone number. It takes less than two minutes.</p>
            </div>
            <div className="step">
              <h3>Step 2 - Fund Your Account</h3>
              <p>
                Add from AU$250 using a payment method that suits you. Your account manager can walk you through it.
              </p>
            </div>
            <div className="step">
              <h3>Step 3 - Trade with AI Support</h3>
              <p>
                The AI watches the markets and flags opportunities. You review them, set your limits, and decide when
                to trade.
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

      {/* Markets — one platform, four markets */}
      <section className="section">
        <div className="container">
          <h2>One Platform, Four Markets</h2>
          <LiveTicker />
          <div className="grid-4" style={{ marginTop: 22 }}>
            {MARKETS.map((m) => (
              <Link className="card" to={m.to} key={m.title} style={{ color: 'var(--text)' }}>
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
          <h2>Tools That Make Trading Easier</h2>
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
          <h2>Built Around How Australians Trade</h2>
          <p className="lead">
            Most trading tools are made for US or European hours. Stakemoor Equity AI is set up for life in Australia.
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
            That is why more people are looking for an AI trading platform Australia can relate to, not one built for
            somewhere else.
          </p>
        </div>
      </section>

      {/* AI vs manual trading */}
      <section className="section section-alt">
        <div className="container">
          <h2>AI-Assisted Trading vs Doing It All Yourself</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Manual Trading</th>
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
          <h2>Is Stakemoor Equity AI Safe to Use?</h2>
          <p className="lead">We know trust matters before you sign up. Here is how we protect you:</p>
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
            Stakemoor Equity AI is a genuine AI trading platform in Australia that puts honesty first. Trading always
            carries risk, and we will never promise guaranteed profits.
          </p>
          <a href="#register" className="btn" style={{ marginTop: 6 }}>
            Open My Free Account
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <h2>What Our Users Say</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {TESTIMONIALS.map((t) => (
              <div className="card" key={t.name}>
                <div className="t-head">
                  <img className="tphoto" src={t.photo} alt={t.name} loading="lazy" width="128" height="128" />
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
          <h2>Frequently Asked Questions</h2>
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
              <h2>Ready to Try a Smarter AI Trading Platform in Australia?</h2>
              <p className="lead">
                Join Stakemoor Equity AI today. Sign up for free, start from AU$250, and let AI do the heavy market
                research for you.
              </p>
            </div>
            <RegistrationForm compact cta="Create My Free Account" />
          </div>
        </div>
      </section>
    </>
  );
}
