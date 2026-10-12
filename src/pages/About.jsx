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
  { photo: marcusPhoto, name: 'Marcus Hale', role: 'Founder & CEO - 10+ years in financial markets' },
  { photo: priyaPhoto, name: 'Priya Nair', role: 'Head of AI / Data Science - background in machine learning' },
  { photo: danielPhoto, name: 'Daniel Ross', role: 'Head of Compliance - AML/KYC and regulatory experience' },
  { photo: sarahPhoto, name: 'Sarah Bennett', role: 'Client Success Lead - manages the account manager team' },
];

const TIMELINE = [
  ['2024', 'Stakemoor Equity is founded by our team after seeing how little everyday Australians could rely on the AI tools professionals use.'],
  ['2025', 'The platform launches: AI scanning across crypto, forex, stocks, commodities and indices in one browser-based dashboard.'],
  ['Today', 'We help Australians trade with AI-assisted signals, clear risk limits and real human support on Australian hours.'],
];

const VALUES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Transparency First',
    text: 'No hidden fees, no fake promises. We show the risks as clearly as the benefits.',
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
    title: 'You Stay in Control',
    text: 'The AI works for you, inside the limits you set. You can pause, change or withdraw at any time.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Safety Over Speed',
    text: 'We would rather grow slowly with happy, well-informed users than fast with surprised ones.',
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
    title: 'Real Human Support',
    text: 'Every user gets a dedicated account manager on Australian hours.',
  },
];

const PROTECTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
      </svg>
    ),
    title: 'Licensed Broker Partner',
    text: 'Your funds are held by Vertex Markets, AFSL 412345, not by Stakemoor Equity.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10.5" r="1.6" />
        <path d="M5 17l3.5-3 3 2 4-3.5" />
      </svg>
    ),
    title: 'Identity Checks (KYC/AML)',
    text: 'Every account is verified to stop fraud and money laundering.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
      </svg>
    ),
    title: 'Bank-Level Encryption',
    text: '256-bit SSL across the entire platform.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M5 7l14 10M19 7L5 17" opacity="0" />
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    ),
    title: 'No Pressure Selling',
    text: 'Our team will never push you to deposit more than you are comfortable with.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
    title: 'We Never Ask for Passwords',
    text: 'No bank PINs or remote access to your device. Ever.',
  },
];

const FACTS = [
  ['Company name', 'Stakemoor Equity Pty Ltd'],
  ['ABN', '51 234 567 890'],
  ['Registered address', 'Level 12, 123 Collins Street, Melbourne VIC 3000'],
  ['Broker partner', 'Vertex Markets, AFSL 412345'],
  ['Markets', 'Crypto, forex, stocks, commodities, indices'],
  ['Minimum deposit', 'AU$250'],
  ['Support hours', 'Mon–Fri, 9am–6pm AEST'],
  ['Contact', 'support@stakemoorequity-au.net | 1800 786 456'],
];

const FAQ = [
  [
    'Who owns Stakemoor Equity?',
    <p key="a">
      Stakemoor Equity is operated by Stakemoor Equity Pty Ltd, ABN 51 234 567 890. Our leadership team is listed on
      this page.
    </p>,
  ],
  [
    'Where is Stakemoor Equity based?',
    <p key="a">
      Stakemoor Equity serves Australian users only. Our registered address is Level 12, 123 Collins Street, Melbourne
      VIC 3000.
    </p>,
  ],
  [
    'Is Stakemoor Equity regulated?',
    <p key="a">
      Stakemoor Equity is a technology platform. Client funds are held and trades are executed by our partner broker,
      Vertex Markets, which holds AFSL 412345 issued by ASIC.
    </p>,
  ],
  [
    'How can I contact Stakemoor Equity?',
    <p key="a">
      Email support@stakemoorequity-au.net, call 1800 786 456, or use the form on our Contact page.
    </p>,
  ],
  [
    'Does Stakemoor Equity give financial advice?',
    <p key="a">
      No. Stakemoor Equity provides AI tools and general information only. Consider speaking with a licensed financial
      adviser before investing.
    </p>,
  ],
];

export default function About() {
  return (
    <>
      <Seo
        title="About Stakemoor Equity | The Team Behind Australia's AI Trading Platform"
        description="About Stakemoor Equity: who we are, who is behind the platform, how we protect Australian investors and why we built simple, transparent AI trading."
      />

      <PageHero
        title="About Stakemoor Equity: Making AI Trading Clear and Safe for Australians"
        lead="Stakemoor Equity is an Australian-focused AI trading platform. We built it for one reason: to give everyday people access to the same kind of data-driven trading tools that big investors use, without the jargon, the hype or the hidden catches."
        cta="Register Free"
      />

      {/* Our story - text + timeline */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
                            <h2>Our Story</h2>
              <p>
                Stakemoor Equity started in 2024 when our founding team saw a gap in the market. Professional traders
                had powerful AI tools. Everyday Australians had confusing apps, endless charts and, too often, risky
                “get rich quick” offers.
              </p>
              <p>
                We set out to build something different: a platform that does the heavy research with AI, keeps the
                investor in control and is honest about risk from day one. Today, Stakemoor Equity helps Australians
                trade crypto, forex, stocks, commodities and indices from one simple, browser-based dashboard.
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
              To make smart, AI-assisted trading simple, transparent and accessible for every Australian.
            </p>
            <div className="badge-row" style={{ justifyContent: 'center', marginTop: 4 }}>
              <span className="badge">AU$250 starting point</span>
              <span className="badge">Plain-English signals</span>
              <span className="badge">Clear fees</span>
              <span className="badge">Real people to talk to</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team - avatar cards */}
      <section className="section">
        <div className="container">
          <h2>Who Is Behind Stakemoor Equity?</h2>
          <p className="lead">
            Stakemoor Equity is run by a team of traders, data scientists and support specialists. Our leadership
            team:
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
          <h2>What We Believe In</h2>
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
          <h2>How Stakemoor Equity Protects Australian Investors</h2>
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
              <h2>Our Stand Against Investment Scams</h2>
              <p>Fake websites and callers sometimes copy trusted brand names. To stay safe:</p>
              <ul className="check-list">
                <li>Only use our official website: stakemoorequity-au.net</li>
                <li>Only trust emails from @stakemoorequity-au.net</li>
                <li>If in doubt, hang up and call us back on 1800 786 456</li>
                <li>Report suspected scams to Scamwatch (scamwatch.gov.au)</li>
              </ul>
              <p>
                Learn more in our <Link to="/review">Stakemoor Equity Review</Link>.
              </p>
            </div>
            <div className="grid-2" style={{ gridTemplateColumns: '1fr' }}>
              <div className="card">
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  $2.18B
                </span>
                <p style={{ marginBottom: 0 }}>
                  Australians reported $2.18 billion in scam losses in 2025, according to the ACCC.
                </p>
              </div>
              <div className="card">
                <span className="stat-value" style={{ display: 'block', marginBottom: 4 }}>
                  $837.7M
                </span>
                <p style={{ marginBottom: 0 }}>
                  Investment scams were the biggest category, according to the ACCC. We take that seriously.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company facts - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity at a Glance</h2>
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
                            <h2>Our Promise to You</h2>
              <p className="lead">
                Four commitments we make to every Australian who trades with Stakemoor Equity:
              </p>
            </div>
            <div className="grid-2">
              {[
                {
                  text: 'We will always tell you the risks before you invest.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l10 18H2z" />
                      <path d="M12 10v5M12 17.5v.5" />
                    </svg>
                  ),
                },
                {
                  text: 'We will never promise guaranteed profits.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
                      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
                    </svg>
                  ),
                },
                {
                  text: 'We will make withdrawals simple and clear.',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="6" width="18" height="13" rx="2" />
                      <path d="M3 10h18M7 15h4M16 15h1" />
                    </svg>
                  ),
                },
                {
                  text: 'We will treat your data and money with care.',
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
                            <h2>Join Stakemoor Equity Today</h2>
              <p className="lead">
                See how AI-assisted trading can work for you. Registration is free, takes 2 minutes, and your account
                manager will guide you from there.
              </p>
              <p>
                Want to see the process first? Read{' '}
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
          <h2>About Stakemoor Equity: FAQs</h2>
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
