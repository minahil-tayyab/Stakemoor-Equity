import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function RiskDisclosure() {
  return (
    <>
      <Seo
        title="Risk Disclosure | Stakemoor Equity AI Trading"
        description="Understand the risks of trading crypto, forex, shares, commodities and CFDs on the Stakemoor Equity platform before you start."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Risk Disclosure Notice</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>Overall Risk Warning</h2>
          <p>
            Trading in financial markets, including cryptocurrencies, shares, forex, commodities, precious metals and
            CFDs, involves substantial risk and is not appropriate for every investor. You could lose some or all of
            the capital you commit. Never trade with money you cannot afford to lose.
          </p>

          <h2 style={{ marginTop: 30 }}>Volatility in the Markets</h2>
          <p>
            Financial markets can be extremely volatile, with prices changing rapidly and without warning. Past
            performance is not a dependable guide to future results, and no automated system, including AI-driven
            analysis, can guarantee profits or eliminate risk.
          </p>

          <h2 style={{ marginTop: 30 }}>Leverage and CFD Products</h2>
          <p>
            Leveraged products such as CFDs amplify both gains and losses. Even a minor market movement can cause a
            sharp change in your balance. Research by ASIC shows that most retail clients lose money when trading
            CFDs. Ensure you fully understand leverage before you trade these instruments.
          </p>

          <h2 style={{ marginTop: 30 }}>AI Trading and Trade Signals</h2>
          <p>
            Our AI analyses markets and generates trade signals, but no model is correct every time. Strategies that
            succeeded in the past may cease to work, and automated trading can generate losses while you are not
            monitoring it. Always set a stop-loss, a daily loss limit and a per-trade risk level you are comfortable
            with.
          </p>

          <h2 style={{ marginTop: 30 }}>Not Financial Advice</h2>
          <p>
            No content on this website or platform constitutes financial, investment or tax advice. Material is
            supplied for general information only and does not take into account your objectives, financial situation
            or needs. You are solely responsible for your trading decisions, and you may wish to obtain independent
            professional advice.
          </p>

          <h2 style={{ marginTop: 30 }}>Client Funds and Regulation</h2>
          <p>
            {SITE.name} is a technology platform. Client funds are held, and trades are executed, by our partner
            broker, which holds an Australian Financial Services Licence (AFSL) issued by ASIC. Retail clients of
            ASIC-licensed brokers benefit from negative balance protection, meaning you cannot lose more than the
            money in your account.
          </p>

          <h2 style={{ marginTop: 30 }}>Risks in Technology</h2>
          <p>
            Although we employ industry-leading security measures, including 256-bit SSL encryption, no system is
            completely immune to technical failure, cyber attack or human error. Protecting your account credentials
            remains your responsibility. We will never request your passwords, bank PINs or remote access to your
            device.
          </p>

          <h2 style={{ marginTop: 30 }}>Your Own Responsibility</h2>
          <p>
            Before trading, assess your financial situation, experience and tolerance for risk. Make use of the risk
            management tools on our <Link to="/risk-management-tools">Risk Management Tools</Link> page, trade only
            with capital you can afford to lose, and obtain independent advice whenever you have doubts.
          </p>
        </div>
      </section>
    </>
  );
}
