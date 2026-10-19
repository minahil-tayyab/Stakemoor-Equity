import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy of Stakemoor Equity AI Trading"
        description="Read Stakemoor Equity's privacy policy: how we collect, use, share and protect your personal information in line with Australian privacy law."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Our Privacy Policy</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>1. Who We Are</h2>
          <p>
            {SITE.name} (“we” or “us”) runs {SITE.domain}. The following policy describes how we gather, use, store
            and safeguard your personal information whenever you access our website and services.
          </p>

          <h2 style={{ marginTop: 30 }}>2. Information We Gather</h2>
          <p>We gather only the details required to create and maintain your account:</p>
          <ul className="check-list">
            <li>The contact details you enter in our forms: first name, surname, email address and phone number.</li>
            <li>Identity verification documents (photo ID and proof of address) when Australian AML/KYC rules require them.</li>
            <li>Simple usage information, including the pages you visit and the type of device you use, which helps us keep the site operational and secure.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>3. Use of Your Information</h2>
          <p>We use your information to:</p>
          <ul className="check-list">
            <li>Get in touch about your registration and respond to your questions.</li>
            <li>Confirm your identity as required by Australian anti-money-laundering rules.</li>
            <li>Deliver, run and enhance our platform and support services.</li>
            <li>Satisfy our legal and regulatory duties.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>4. Sharing Your Information</h2>
          <p>
            We disclose information only when needed: to our partner broker so that your trading account can be
            opened and maintained, and to service providers who assist us in operating the website. We never sell your
            personal information to anyone.
          </p>

          <h2 style={{ marginTop: 30 }}>5. How We Protect Your Data</h2>
          <p>
            All data is safeguarded with 256-bit SSL encryption while in transit and held securely in accordance with
            Australian privacy law. Only team members who require access in order to support you may view personal
            information.
          </p>

          <h2 style={{ marginTop: 30 }}>6. Your Privacy Rights</h2>
          <p>
            You are entitled to ask for access to the personal information we hold about you, or for it to be
            corrected. You may also request that we delete your data, subject to legal requirements that may oblige us
            to retain records.
          </p>

          <h2 style={{ marginTop: 30 }}>7. Getting in Touch</h2>
          <p>
            If you have a privacy question or request, send an email to <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a> or reach us through our <Link to="/contact">Contact</Link> page.
          </p>

          <p style={{ marginTop: 30 }}>
            We may revise this policy from time to time. Any amendments will be published on this page.
          </p>
        </div>
      </section>
    </>
  );
}
