import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function ThankYou() {
  return (
    <>
      <Seo
        title="Thank You | Stakemoor Equity"
        description="Your Stakemoor Equity registration has been received. An account manager will contact you shortly."
      />
      <section className="section" style={{ paddingTop: 90, paddingBottom: 90 }}>
        <div className="container">
          <div className="card center" style={{ maxWidth: 640, margin: '0 auto', padding: 48 }}>
            <span className="tick" style={{ fontSize: 44, color: 'var(--ok)', display: 'block', marginBottom: 14 }}>
              ✓
            </span>
            <h1 style={{ fontSize: 30, marginBottom: 12 }}>Thank You - You’re Almost There</h1>
            <p style={{ color: 'var(--muted)', fontSize: 16.5 }}>
              Your registration has been received. A dedicated account manager will call you shortly to help you set
              up your account, answer your questions and walk you through the dashboard.
            </p>
            <div className="hero-cta-row" style={{ justifyContent: 'center', marginTop: 22 }}>
              <Link to="/how-it-works" className="btn">
                See How It Works
              </Link>
              <Link to="/" className="btn btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
