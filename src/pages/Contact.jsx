import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const OPTIONS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'Phone',
    detail: <a href="tel:1800786456">1800 786 456</a>,
    bestFor: 'Quick questions and account help',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    title: 'Email',
    detail: <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>,
    bestFor: 'Documents and detailed questions',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 0 1-9 9H4l1.5-3A9 9 0 1 1 21 12z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </svg>
    ),
    title: 'Live chat',
    detail: 'Available in your dashboard',
    bestFor: 'Fast answers while you trade',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
    title: 'Callback request',
    detail: 'Form below',
    bestFor: 'New users who want a guided start',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    title: 'Registered address',
    detail: 'Level 12, 123 Collins Street, Melbourne VIC 3000, ABN 51 234 567 890',
    bestFor: 'Formal letters',
  },
];

const AFTER = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    title: 'We confirm',
    text: 'We confirm your message by email straight away.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="13" rx="2" />
        <path d="M7 6l5 3 5-3" />
      </svg>
    ),
    title: 'We reply',
    text: 'A team member replies within 1 business day for email, or calls you at your chosen time.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'We solve it',
    text: 'We solve it or guide you to the next step, with no pressure and no sales scripts.',
  },
];

const SELF_HELP = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.2 9.5a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.5-2.8 4" />
        <path d="M12 17h.01" />
      </svg>
    ),
    title: 'Sign-up and verification',
    text: 'See our FAQ',
    to: '/faq',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 3H9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-3a2 2 0 0 0-1.5-1z" opacity="0" />
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 9h16M8 17h8" />
      </svg>
    ),
    title: 'How the platform works',
    text: 'See How It Works',
    to: '/how-it-works',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
    title: 'Using Stakemoor Equity on your phone',
    text: 'See our FAQ',
    to: '/faq',
  },
];

const TRUST_CHANNELS = [
  'Phone: 1800 786 456',
  'Email: addresses ending in @stakemoorequity-au.net',
  'Website: stakemoorequity-au.net',
];

const NEVER_ASK = [
  'Your password',
  'Your bank PIN',
  'Remote access to your device',
  'Payment in gift cards or crypto to a personal wallet',
];

const COMPLAINTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    title: 'Contact us first',
    text: (
      <>
        Email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a> with your account
        details and what happened.
      </>
    ),
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'We respond',
    text: 'We acknowledge your complaint within 1 business day and aim to resolve it within 30 days.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Still not happy?',
    text: 'Complaints about trading or funds held by our partner broker can go to the Australian Financial Complaints Authority (AFCA), a free, independent service: afca.org.au (AFCA member number 112233).',
  },
];

const FAQ = [
  [
    'What is the Stakemoor Equity phone number?',
    <p key="a">You can call our Australian support team on 1800 786 456 during Mon–Fri, 9am–6pm AEST.</p>,
  ],
  [
    'How fast does Stakemoor Equity support reply?',
    <p key="a">
      Emails are answered within 1 business day. Callback requests are returned at the time you choose.
    </p>,
  ],
  [
    'Can I visit the Stakemoor Equity office?',
    <p key="a">Visits are by appointment only. Please email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a> to arrange one.</p>,
  ],
  [
    'How do I make a complaint about Stakemoor Equity?',
    <p key="a">
      Email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>. If you’re not satisfied with our response, you can contact AFCA, Australia’s free and
      independent financial complaints service.
    </p>,
  ],
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Stakemoor Equity | Phone, Email and Australian Support Team"
        description="Contact Stakemoor Equity's Australian support team by phone, email or callback request. Get help with sign-up, deposits, withdrawals or your account."
      />

      <PageHero
        title="Contact Stakemoor Equity: Talk to a Real Person in Australia"
        lead="Questions about getting started, your account or a withdrawal? Our Australian team is here to help. Pick the way that suits you best, and we'll get back to you fast."
        cta="Request a Callback"
        ctaHref="#register"
      />

      {/* Contact options - full-width icon rows */}
      <section className="section">
        <div className="container">
          <h2>Ways to Reach Us</h2>
          <div style={{ marginTop: 22 }}>
            {OPTIONS.map((o) => (
              <div className="protect-row" key={o.title}>
                <span className="icon-tile">{o.icon}</span>
                <div>
                  <b>{o.title}</b>
                  <span>{o.detail}</span>
                </div>
                <span className="protect-note">{o.bestFor}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            Support hours: Mon–Fri, 9am–6pm AEST. Messages received after hours are answered the next business day.
          </p>
        </div>
      </section>

      {/* Callback form */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Request a Free Callback</h2>
              <p className="lead">
                Prefer to talk it through? Leave your details and an account manager will call you at a time that suits
                you.
              </p>
            </div>
            <RegistrationForm
              compact
              variant="callback"
              cta="Request My Callback"
              note="We'll only use your details to contact you about your enquiry. See our Privacy Policy."
            />
          </div>
        </div>
      </section>

      {/* What happens next - icon cards */}
      <section className="section">
        <div className="container">
          <h2>What Happens After You Contact Us</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {AFTER.map((a) => (
              <div className="card" key={a.title}>
                <span className="icon-tile">{a.icon}</span>
                <h3>{a.title}</h3>
                <p style={{ marginBottom: 0 }}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Self help - link cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Need a Quick Answer?</h2>
          <p className="lead">Many common questions are already answered here:</p>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {SELF_HELP.map((s) => (
              <Link className="card" to={s.to} key={s.title} style={{ color: 'var(--text)' }}>
                <span className="icon-tile">{s.icon}</span>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>
                  {s.text} <span className="review-arrow">→</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Verify us - trust channels vs never ask */}
      <section className="section">
        <div className="container">
          <h2>How to Know It’s Really Stakemoor Equity</h2>
          <p className="lead">Scammers sometimes pretend to be trusted companies. Our team will only contact you from:</p>
          <div className="grid-2" style={{ marginTop: 22 }}>
            <div className="card">
              <h3>Only Trust These Channels</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {TRUST_CHANNELS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p style={{ marginTop: 14, marginBottom: 0 }}>
                If something feels wrong, hang up and call us back on our official number.
              </p>
            </div>
            <div className="card redflag-card">
              <h3>We Will Never Ask For</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {NEVER_ASK.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="protect-row" style={{ marginTop: 18, marginBottom: 0 }}>
            <span className="icon-tile">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16v12H8l-4 4z" />
                <path d="M8 8h8M8 11h5" />
              </svg>
            </span>
            <div>
              <b>Report a Scam Using Our Name</b>
              <span>
                If someone contacts you pretending to be Stakemoor Equity, email{' '}
                <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a> with “Scam report” in
                the subject line. You can also report it to Scamwatch (scamwatch.gov.au) and contact your bank if you
                have sent money.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Complaints - connected flow */}
      <section className="section section-alt">
        <div className="container">
          <h2>Making a Complaint</h2>
          <p className="lead">We take every complaint seriously and aim to fix problems quickly and fairly.</p>
          <div className="flow" style={{ marginTop: 22 }}>
            {COMPLAINTS.map((c) => (
              <div className="flow-step" key={c.title}>
                <span className="flow-num">{c.icon}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p style={{ marginBottom: 0 }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="container">
          <div className="mission-panel">
                        <h2>New to Stakemoor Equity?</h2>
            <p className="mission-statement" style={{ fontSize: 17, color: 'var(--muted)' }}>
              Registration is free and takes 2 minutes. Your account manager will call you to answer every question
              before you invest a cent.
            </p>
            <Link to="/" className="btn">
              Create My Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Trading crypto, forex, shares and CFDs involves high risk and may not suit every investor. Most retail
            clients lose money trading CFDs. You could lose some or all of your deposit. Past performance does not
            guarantee future results. Stakemoor Equity does not provide financial advice. Please read our Disclosure
            and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
