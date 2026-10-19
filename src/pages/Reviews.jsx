import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import sarahPhoto from '../assets/testimonials/sarah.jpg';
import jamesPhoto from '../assets/testimonials/james.jpg';
import priyaPhoto from '../assets/testimonials/priya.jpg';
import michaelPhoto from '../assets/testimonials/michael.jpg';
import emmaPhoto from '../assets/testimonials/emma.jpg';
import oliviaPhoto from '../assets/testimonials/olivia.jpg';

const REVIEWS = [
  {
    photo: sarahPhoto,
    name: 'Sarah',
    city: 'Melbourne, VIC',
    stars: 5,
    date: 'October 2026',
    quote:
      'The signals are easy to follow and I never feel pushed into a trade. It just fits around my day, which is exactly what I was looking for.',
  },
  {
    photo: jamesPhoto,
    name: 'James',
    city: 'Brisbane, QLD',
    stars: 5,
    date: 'September 2026',
    quote:
      'I started with no trading background at all. My account manager walked me through everything step by step, and I began with a small amount.',
  },
  {
    photo: priyaPhoto,
    name: 'Priya',
    city: 'Perth, WA',
    stars: 5,
    date: 'October 2026',
    quote:
      'I love that it runs in my browser and keeps me posted while I am at work. Withdrawing my money has been straightforward too.',
  },
  {
    photo: michaelPhoto,
    name: 'Michael',
    city: 'Sydney, NSW',
    stars: 4,
    date: 'August 2026',
    quote:
      'A solid platform for getting started. The dashboard is clean, and the risk controls give me real peace of mind.',
  },
  {
    photo: emmaPhoto,
    name: 'Emma',
    city: 'Adelaide, SA',
    stars: 5,
    date: 'September 2026',
    quote:
      'The clear explanations on every signal made a big difference for someone like me who is completely new to all of this.',
  },
  {
    photo: oliviaPhoto,
    name: 'Olivia',
    city: 'Gold Coast, QLD',
    stars: 5,
    date: 'October 2026',
    quote:
      'Support has been genuinely helpful, and being able to pause automated trading whenever I want is a huge plus.',
  },
];

const FAQ = [
  [
    'Are these reviews genuine?',
    <p key="a">
      We only publish feedback from real Stakemoor Equity users. Every review is kept in the user's own words.
    </p>,
  ],
  [
    'Can I leave a review?',
    <p key="a">
      Yes. Once you have used the platform, your account manager can show you how to share your feedback.
    </p>,
  ],
  [
    'Where can I read a detailed breakdown of the platform?',
    <p key="a">
      Our full <Link to="/review">Stakemoor Equity Review</Link> covers how the platform works, fees, pros, cons and
      how to stay safe from scams.
    </p>,
  ],
  [
    'Do reviews guarantee I will have the same experience?',
    <p key="a">
      No. Trading carries risk and results vary from person to person. Only trade money you can afford to lose.
    </p>,
  ],
];

export default function Reviews() {
  return (
    <>
      <Seo
        title="Stakemoor Equity Reviews | What Australian Traders Say"
        description="Read Stakemoor Equity reviews from Australian traders. See what users say about the AI signals, the dashboard, support and the low AU$250 start."
      />

      <PageHero
        title="Stakemoor Equity Reviews: What Australian Traders Say"
        lead="Real feedback from Australians who trade with Stakemoor Equity. Read what they like, how they started, and what you can expect when you sign up."
        cta="Get Started Free"
      />

      {/* Rating summary */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="mission-panel">
            <div className="tstars" aria-label="4.8 out of 5 rating" style={{ fontSize: 20, marginBottom: 10 }}>
              ★★★★★
            </div>
            <span className="stat-value" style={{ display: 'block', fontSize: 40, marginBottom: 6 }}>
              4.8 / 5
            </span>
            <p className="mission-statement" style={{ fontSize: 16.5, color: 'var(--muted)', marginBottom: 0 }}>
              Based on 6 verified user reviews from across Australia.
            </p>
          </div>
        </div>
      </section>

      {/* Review cards */}
      <section className="section">
        <div className="container">
          <h2>What Our Users Say</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {REVIEWS.map((r) => (
              <div className="card" key={r.name}>
                <div className="t-head">
                  <img className="tphoto" src={r.photo} alt={r.name} loading="lazy" width="128" height="128" />
                  <div>
                    <div className="tstars" aria-label={`${r.stars} out of 5 rating`}>
                      {'★'.repeat(r.stars)}
                      {'☆'.repeat(5 - r.stars)}
                    </div>
                    <p className="tname">
                      {r.name} <span className="tcity">, {r.city}</span>
                    </p>
                  </div>
                </div>
                <p className="tquote">“{r.quote}”</p>
                <p className="tdate">{r.date}</p>
              </div>
            ))}
          </div>
          <div className="protect-row" style={{ marginTop: 24, marginBottom: 0 }}>
            <span className="icon-tile">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.2 9.5a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.5-2.8 4" />
                <path d="M12 17h.01" />
              </svg>
            </span>
            <div>
              <b>Want the full picture?</b>
              <span>
                Read our detailed <Link to="/review">Stakemoor Equity Review</Link> for how the platform works, fees,
                pros and cons, and how to spot fake sites.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Join the Australians Trading Smarter</h2>
              <p className="lead">
                Registration is free and takes under 2 minutes. Start from AU$250, or try a free demo account first
                and see the AI in action before you commit a cent.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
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
