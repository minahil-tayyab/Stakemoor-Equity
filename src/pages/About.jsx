import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import marcusPhoto from '../assets/team/marcus-hale.jpg';
import priyaPhoto from '../assets/team/priya-nair.jpg';
import danielPhoto from '../assets/team/daniel-ross.jpg';
import sarahPhoto from '../assets/team/sarah-bennett.jpg';

const TEAM = [
  { photo: marcusPhoto, name: 'Marcus Hale', role: 'Founder & CEO - 10+ years working in financial markets' },
  { photo: priyaPhoto, name: 'Priya Nair', role: 'Head of AI / Data Science - machine learning background' },
  { photo: danielPhoto, name: 'Daniel Ross', role: 'Head of Compliance - AML/KYC and regulatory experience' },
  { photo: sarahPhoto, name: 'Sarah Bennett', role: 'Client Success Lead - leads our account manager team' },
];

const TIMELINE = [
  ['2024', 'Stakemoor Equity is founded by our team after we saw how little access everyday Australians had to the AI tools used by professionals.'],
  ['2025', 'The platform launches: AI scanning for crypto, forex, stocks, commodities and indices, all within a single browser-based dashboard.'],
  ['Today', 'We help Australians trade using AI-assisted signals, defined risk limits and genuine human support during Australian hours.'],
];

const VALUES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Honesty Comes First',
    text: 'There are no hidden charges and no empty promises. We explain the risks just as clearly as the benefits.',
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
    title: 'Control Stays with You',
    text: 'The AI operates for you, within the limits you define. You may pause, adjust or withdraw whenever you wish.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Safety Before Speed',
    text: 'We would rather expand gradually with satisfied, well-informed users than quickly with people caught off guard.',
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
    title: 'Genuine Human Help',
    text: 'Each user is assigned a dedicated account manager available during Australian hours.',
  },
];

const PROTECTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
      </svg>
    ),
    title: 'Regulated Broker Partner',
    text: 'It is Vertex Markets, AFSL 412345, that holds your money, not Stakemoor Equity.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10.5" r="1.6" />
        <path d="M5 17l3.5-3 3 2 4-3.5" />
      </svg>
    ),
    title: 'Identity Verification (KYC/AML)',
    text: 'We verify every account to guard against fraud and money laundering.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
      </svg>
    ),
    title: 'Bank-Grade Encryption',
    text: 'The whole platform uses 256-bit SSL.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M5 7l14 10M19 7L5 17" opacity="0" />
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    ),
    title: 'No Pushy Sales Tactics',
    text: 'Our team will never pressure you into depositing beyond what feels right for you.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'Passwords Are Never Requested',
    text: 'We will never ask for bank PINs or remote access to your device.',
  },
];

const FACTS = [
  ['Registered company', 'Stakemoor Equity Pty Ltd'],
  ['Australian Business Number (ABN)', '51 234 567 890'],
  ['Registered office', 'Level 12, 123 Collins Street, Melbourne VIC 3000'],
  ['Partner broker', 'Vertex Markets, AFSL 412345'],
  ['Trading markets', 'Crypto, forex, stocks, commodities, indices'],
  ['Smallest deposit', 'AU$250'],
  ['When support is available', 'Mon–Fri, 9am–6pm AEST'],
  ['How to reach us', 'support@stakemoorequity-au.net | 1800 786 456'],
];

const FAQ = [
  [
    'Whose company is Stakemoor Equity?',
    <p key="a">
      Stakemoor Equity is operated by Stakemoor Equity Pty Ltd, ABN 51 234 567 890. You can find our leadership team
      listed on this page.
    </p>,
  ],
  [
    'What is the location of Stakemoor Equity?',
    <p key="a">
      Stakemoor Equity serves Australian users exclusively. Our registered address is Level 12, 123 Collins Street,
      Melbourne VIC 3000.
    </p>,
  ],
  [
    'Does Stakemoor Equity fall under regulation?',
    <p key="a">
      Stakemoor Equity is a technology platform. Our partner broker, Vertex Markets, holds client funds and executes
      trades under AFSL 412345, issued by ASIC.
    </p>,
  ],
  [
    'What is the best way to reach Stakemoor Equity?',
    <p key="a">
      You can email support@stakemoorequity-au.net, phone 1800 786 456, or complete the form on our Contact page.
    </p>,
  ],
  [
    'Is financial advice offered by Stakemoor Equity?',
    <p key="a">
      No. Stakemoor Equity supplies AI tools and general information only. Before investing, consider consulting a
      licensed financial adviser.
    </p>,
  ],
];

export default function About() {
  return (
    <>
      <Seo
        title="About Stakemoor Equity | The Team Behind Australia's AI Trading Platform"
        description="About Stakemoor Equity: the team behind Australia's AI trading platform, how we protect investors and why we built simple, transparent trading."
      />

      <PageHero
        title="About Stakemoor Equity: AI Trading Made Clear and Secure for Australians"
        lead="Stakemoor Equity is an AI trading platform focused on Australia. We created it for a single purpose: to bring everyday people the same data-driven trading tools that large investors enjoy, free of jargon, hype and hidden catches."
        cta="Register Free"
      />

      {/* Our story - text + timeline */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>How We Began</h2>
              <p>
                Stakemoor Equity began in 2024, when our founding team noticed a clear gap. Professional traders had
                access to powerful AI tools. Everyday Australians, by contrast, faced confusing apps, endless charts
                and, all too often, risky “get rich quick” offers.
              </p>
              <p>
                We set out to create something different: a platform that handles the demanding research through AI,
                leaves the investor in charge and is upfront about risk from the very start. Today, Stakemoor Equity
                helps Australians trade crypto, forex, stocks, commodities and indices from a single, straightforward,
                browser-based dashboard.
              </p>
            </div>
            <div className="timeline">
              {TIMELINE.map(([year, text]) => (
                <div className="timeline-item" key={year}>
                  <span className="timeline-year">{year}</span>
                  <p className="timeline-text" style={{ marginBottom: 0 }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission - statement panel */}
      <section className="section section-alt">
        <div className="container">
          <div className="mission-panel">
                        <p className="mission-statement">
              To make intelligent, AI-assisted trading straightforward, transparent and available to every Australian.
            </p>
            <div className="badge-row" style={{ justifyContent: 'center', marginTop: 4 }}>
              <span className="badge">AU$250 to begin</span>
              <span className="badge">Signals in plain English</span>
              <span className="badge">Transparent fees</span>
              <span className="badge">Actual people to speak with</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team - avatar cards */}
      <section className="section">
        <div className="container">
          <h2>Who Runs Stakemoor Equity?</h2>
          <p className="lead">
            Stakemoor Equity is led by traders, data scientists and support specialists. Meet our leadership team:
          </p>
          <div className="grid-4">
            {TEAM.map((t) => (
              <div className="card" key={t.name}>
                <img className="team-photo" src={t.photo} alt={t.name} loading="lazy" width="128" height="128" />
                <h3>{t.name}</h3>
                <p style={{ marginBottom: 0 }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <h2>The Values We Hold</h2>
          <div className="grid-2">
            {VALUES.map((v) => (
              <div className="card" key={v.title}>
                <span className="icon-tile">{v.icon}</span>
                <h3>{v.title}</h3>
                <p style={{ marginBottom: 0 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety - full-width icon rows */}
      <section className="section">
        <div className="container">
          <h2>How We Safeguard Australian Investors</h2>
          <div style={{ marginTop: 22 }}>
            {PROTECTS.map((p) => (
              <div className="protect-row" key={p.title}>
                <span className="icon-tile">{p.icon}</span>
                <div>
                  <b>{p.title}</b>
                  <span>{p.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anti-scam - split with stat cards */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>Our Position on Investment Scams</h2>
              <p>Fraudulent websites and callers sometimes misuse well-known brand names. To protect yourself:</p>
              <ul className="check-list">
                <li>Use only our official website: stakemoorequity-au.net</li>
                <li>Treat only emails from @stakemoorequity-au.net as genuine</li>
                <li>When unsure, end the call and ring us back on 1800 786 456</li>
                <li>Report any suspected scam to Scamwatch (scamwatch.gov.au)</li>
              </ul>
              <p>
                You can read more in our <Link to="/review">Stakemoor Equity Review</Link>.
              </p>
            </div>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr' }}>
              <div className="card">
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  $2.18B
                </span>
                <p style={{ marginBottom: 0 }}>
                  According to the ACCC, Australians reported $2.18 billion in losses to scams during 2025.
                </p>
              </div>
              <div className="card">
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  $837.7M
                </span>
                <p style={{ marginBottom: 0 }}>
                  The ACCC reports that investment scams made up the largest category. We treat this issue with the
                  seriousness it deserves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company facts - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity in Brief</h2>
          <div className="fact-grid">
            {FACTS.map(([label, value]) => (
              <div className="fact-card" key={label}>
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="section section-alt">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Our Commitment to You</h2>
              <p className="lead">
                These are the four commitments we make to every Australian trading with Stakemoor Equity:
              </p>
            </div>
            <div className="grid-2">
              {[
                {
                  text: 'We will always explain the risks before you invest.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l10 18H2z" />
                      <path d="M12 10v5M12 17.5v.5" />
                    </svg>
                  ),
                },
                {
                  text: 'We will never claim that profits are guaranteed.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
                      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
                    </svg>
                  ),
                },
                {
                  text: 'We will keep withdrawals straightforward and transparent.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="6" width="18" height="13" rx="2" />
                      <path d="M3 10h18M7 15h4M16 15h1" />
                    </svg>
                  ),
                },
                {
                  text: 'We will handle your data and money responsibly.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                    </svg>
                  ),
                },
              ].map((p) => (
                <div className="card" key={p.text} style={{ padding: 20 }}>
                  <span className="icon-tile">{p.icon}</span>
                  <p style={{ marginBottom: 0 }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Become Part of Stakemoor Equity Today</h2>
              <p className="lead">
                Discover how AI-assisted trading could work for you. Signing up is free, takes 2 minutes, and your
                account manager will support you from that point on.
              </p>
              <p>
                Would you like to see the process first? Read{' '}
                <Link to="/how-it-works">How Stakemoor Equity Works</Link>.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Stakemoor Equity: Your Questions Answered</h2>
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
