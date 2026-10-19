import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function TermsAndConditions() {
  return (
    <>
      <Seo
        title="Terms & Conditions | Stakemoor Equity Trading"
        description="Read the terms and conditions for using the Stakemoor Equity website and AI trading platform, including deposits and withdrawals."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Terms &amp; Conditions of Use</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>1. Agreeing to the Terms</h2>
          <p>
            By accessing the {SITE.name} website ({SITE.domain}) and platform, you agree to be bound by these Terms
            &amp; Conditions in their entirety. If you do not accept any part of these terms, you should not use our
            services.
          </p>

          <h2 style={{ marginTop: 30 }}>2. Who Can Use the Platform</h2>
          <p>
            You must be aged 18 or over and live in Australia to use this platform. You must have the legal capacity to
            enter into binding contracts, and you are responsible for confirming that your use of the platform is
            lawful in the place where you live.
          </p>

          <h2 style={{ marginTop: 30 }}>3. Creating an Account</h2>
          <p>
            By creating an account, you agree to supply accurate and complete information and to keep it up to date.
            You are responsible for maintaining the confidentiality of your login credentials and for every activity
            carried out under your account. Verification under Australian AML/KYC rules requires a valid photo ID and
            proof of address.
          </p>

          <h2 style={{ marginTop: 30 }}>4. Paying In and Withdrawing Funds</h2>
          <p>
            The minimum deposit amount is AU$250. Your funds are held in your own trading account by our partner
            broker, not by {SITE.name}. You may request a withdrawal from your dashboard at any time; withdrawals are
            returned to the same method you used to make your deposit, and further verification may be required for
            security and compliance purposes.
          </p>

          <h2 style={{ marginTop: 30 }}>5. Trading and AI-Generated Signals</h2>
          <p>
            The platform offers AI-generated trade signals and automated trading tools purely as general information.
            Signals do not take into account your personal objectives, financial situation or needs, and do not
            constitute personal financial advice. Trades are carried out through a partner broker, and every trading
            decision, together with its outcome, remains your responsibility.
          </p>

          <h2 style={{ marginTop: 30 }}>6. Acknowledging the Risks</h2>
          <p>
            Trading in financial markets involves substantial risk, including the possible loss of your entire
            deposit. You acknowledge that no AI system can guarantee profits, that past performance does not indicate
            future results, and that you should trade only with capital you can afford to lose. Please read our{' '}
            <Link to="/risk-disclosure">Risk Disclosure</Link> in full before you begin trading.
          </p>

          <h2 style={{ marginTop: 30 }}>7. Charges and Fees</h2>
          <p>
            Creating an account is free of charge. Trading costs, including spreads, are charged by the broker and
            displayed in your dashboard before you trade. Fee schedules may be revised from time to time, and any
            changes will be published on the platform.
          </p>

          <h2 style={{ marginTop: 30 }}>8. Permitted Use</h2>
          <p>You agree that you will not:</p>
          <ul className="cross-list">
            <li>Use the platform for any illegal purpose.</li>
            <li>Try to obtain unauthorised access to our systems or to other users’ accounts.</li>
            <li>Disrupt the operation of the platform.</li>
            <li>Submit information that is false or misleading.</li>
          </ul>

          <h2 style={{ marginTop: 30 }}>9. Ownership of Content</h2>
          <p>
            All content on this website, including text, graphics, logos and software, belongs to {SITE.name} or its
            licensors and is protected by intellectual property laws. You may not copy or distribute it without our
            prior written consent.
          </p>

          <h2 style={{ marginTop: 30 }}>10. Limits on Our Liability</h2>
          <p>
            To the maximum extent allowed by law, {SITE.name} accepts no liability for indirect, incidental or
            consequential losses resulting from your use of the platform, including trading losses. Nothing in these
            terms restricts any rights you may have under the Australian Consumer Law.
          </p>

          <h2 style={{ marginTop: 30 }}>11. Updates to These Terms</h2>
          <p>
            We may amend these Terms &amp; Conditions at any time. If you continue to use the platform after changes
            come into effect, you are deemed to accept the revised terms.
          </p>

          <p style={{ marginTop: 30 }}>
            If you have questions about these terms, you can reach us through our <Link to="/contact">Contact</Link> page.
          </p>
        </div>
      </section>
    </>
  );
}
