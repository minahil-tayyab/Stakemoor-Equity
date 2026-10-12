import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy of Stakemoor Equity AI Trading"
        description="How Stakemoor Equity collects, uses and protects your personal information, in line with Australian privacy law."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Privacy Policy</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>1. Who We Are</h2>
          <p>
            {SITE.name} (“we”, “us”) operates {SITE.domain}. This policy explains how we collect, use, store and
            protect your personal information when you use our website and services.
          </p>

          <h2 style={{ marginTop: 30 }}>2. What We Collect</h2>
          <p>We collect only the information needed to set up and support your account:</p>
          <ul className="check-list">
            <li>Contact details you submit in our forms: first name, last name, email address and phone number.</li>
            <li>Account verification documents (photo ID and proof of address) where required by Australian AML/KYC rules.</li>
            <li>Basic usage data such as pages visited and device type, used to keep the site working and secure.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>3. How We Use Your Information</h2>
          <p>Your information is used to:</p>
          <ul className="check-list">
            <li>Contact you about your registration and answer your questions.</li>
            <li>Verify your identity under Australian anti-money-laundering requirements.</li>
            <li>Provide, operate and improve our platform and support.</li>
            <li>Meet our legal and regulatory obligations.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>4. Who We Share It With</h2>
          <p>
            We share information only where necessary: with our partner broker to open and service your trading
            account, and with service providers who help us run the website. We do not sell your personal information
            to anyone.
          </p>

          <h2 style={{ marginTop: 30 }}>5. Security</h2>
          <p>
            All data is protected with 256-bit SSL encryption in transit and stored securely under Australian privacy
            law. Access to personal information is limited to team members who need it to support you.
          </p>

          <h2 style={{ marginTop: 30 }}>6. Your Rights</h2>
          <p>
            You may request access to, or correction of, the personal information we hold about you. You can also ask
            us to delete your data, subject to legal requirements that may require us to keep records.
          </p>

          <h2 style={{ marginTop: 30 }}>7. Contact</h2>
          <p>
            For privacy questions or requests, email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a> or use our <Link to="/contact">Contact</Link> page.
          </p>

          <p style={{ marginTop: 30 }}>
            This policy may be updated from time to time. Any changes will be posted on this page.
          </p>
        </div>
      </section>
    </>
  );
}
