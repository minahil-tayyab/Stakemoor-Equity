import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function TermsAndConditions() {
  return (
    <>
      <Seo
        title="Terms & Conditions | Stakemoor Equity Trading"
        description="The terms and conditions for using the Stakemoor Equity website and AI trading platform."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Terms &amp; Conditions</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>1. Acceptance of Terms</h2>
          <p>
            Using the {SITE.name} website ({SITE.domain}) and platform means you accept these Terms &amp; Conditions
            in full. If any part of these terms is not acceptable to you, please do not use our services.
          </p>

          <h2 style={{ marginTop: 30 }}>2. Eligibility</h2>
          <p>
            To use this platform you must be at least 18 years old and reside in Australia. You must be legally able
            to enter into binding contracts, and it is your responsibility to ensure that using the platform is lawful
            where you live.
          </p>

          <h2 style={{ marginTop: 30 }}>3. Account Registration</h2>
          <p>
            When you create an account, you agree to provide accurate and complete information and to keep it current.
            You are responsible for keeping your login credentials confidential and for all activity that takes place
            under your account. Account verification under Australian AML/KYC rules requires a valid photo ID and
            proof of address.
          </p>

          <h2 style={{ marginTop: 30 }}>4. Deposits and Withdrawals</h2>
          <p>
            The minimum deposit is AU$250. Funds are held by our partner broker in your own trading account, not by{' '}
            {SITE.name}. You can request a withdrawal from your dashboard at any time; withdrawals are paid back to
            the same method you used to deposit, and additional verification may be required for security and
            compliance.
          </p>

          <h2 style={{ marginTop: 30 }}>5. Trading and AI Signals</h2>
          <p>
            The platform provides AI-generated trade signals and automated trading tools as general information only.
            Signals do not consider your personal objectives, financial situation or needs, and are not personal
            financial advice. Trades are executed through a partner broker, and all trading decisions and their
            outcomes remain your responsibility.
          </p>

          <h2 style={{ marginTop: 30 }}>6. Risk Acknowledgment</h2>
          <p>
            Trading in financial markets carries substantial risk, up to and including the loss of your entire
            deposit. You acknowledge that no AI system can guarantee profits, that past performance is no guide to
            future results, and that you trade only with capital you can afford to lose. Please read our{' '}
            <Link to="/risk-disclosure">Risk Disclosure</Link> in full before trading.
          </p>

          <h2 style={{ marginTop: 30 }}>7. Fees</h2>
          <p>
            Registration is free. Trading costs, such as spreads, are charged by the broker and shown in your
            dashboard before you trade. Any fee schedule may be updated from time to time, with changes published on
            the platform.
          </p>

          <h2 style={{ marginTop: 30 }}>8. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="cross-list">
            <li>Use the platform for any unlawful purpose.</li>
            <li>Attempt to gain unauthorised access to our systems or other users’ accounts.</li>
            <li>Interfere with the operation of the platform.</li>
            <li>Provide false or misleading information.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>9. Intellectual Property</h2>
          <p>
            All content on this website - text, graphics, logos and software - belongs to {SITE.name} or its licensors
            and is protected by intellectual property laws. You may not reproduce or distribute it without our prior
            written consent.
          </p>

          <h2 style={{ marginTop: 30 }}>10. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, {SITE.name} is not liable for indirect, incidental or consequential
            losses arising from your use of the platform, including trading losses. Nothing in these terms limits
            rights you may have under the Australian Consumer Law.
          </p>

          <h2 style={{ marginTop: 30 }}>11. Changes to These Terms</h2>
          <p>
            These Terms &amp; Conditions may be amended at any time. Continuing to use the platform after changes take
            effect means you accept the revised terms.
          </p>

          <p style={{ marginTop: 30 }}>
            Questions about these terms? Contact us on our <Link to="/contact">Contact</Link> page.
          </p>
        </div>
      </section>
    </>
  );
}
