import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE } from '../config';

export default function RiskDisclosure() {
  return (
    <>
      <Seo
        title="Risk Disclosure | Stakemoor Equity AI Trading"
        description="The risks of trading crypto, forex, shares, commodities and CFDs on the Stakemoor Equity platform."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
                    <h1>Risk Disclosure</h1>
          <p>Last updated: October 2026</p>

          <h2 style={{ marginTop: 30 }}>General Risk Warning</h2>
          <p>
            Trading in financial markets - cryptocurrencies, shares, forex, commodities, precious metals and CFDs
            included - carries substantial risk and is not suitable for every investor. You may lose some or all of
            the capital you commit. Never trade with money you cannot afford to lose.
          </p>

          <h2 style={{ marginTop: 30 }}>Market Volatility</h2>
          <p>
            Financial markets can be highly volatile, with prices moving quickly and unpredictably. Past performance
            is not a reliable indicator of future results, and no automated system - AI-driven analysis included - can
            guarantee profits or remove risk.
          </p>

          <h2 style={{ marginTop: 30 }}>Leverage and CFDs</h2>
          <p>
            Leveraged products such as CFDs magnify gains and losses alike. Even a small market movement can change
            your balance sharply. ASIC research shows most retail clients lose money trading CFDs. Make sure you fully
            understand leverage before trading these instruments.
          </p>

          <h2 style={{ marginTop: 30 }}>AI Trading and Signals</h2>
          <p>
            Our AI scans markets and creates trade signals, but no model is right every time. Strategies that worked
            in the past may stop working, and automated trading can produce losses while you are not watching. Always
            set a stop-loss, a daily loss limit and a risk per trade you are comfortable with.
          </p>

          <h2 style={{ marginTop: 30 }}>No Financial Advice</h2>
          <p>
            Nothing on this website or platform is financial, investment or tax advice. Content is provided for
            general information only and does not consider your objectives, financial situation or needs. You alone
            are responsible for your trading decisions, and you may wish to seek independent professional advice.
          </p>

          <h2 style={{ marginTop: 30 }}>Funds and Regulation</h2>
          <p>
            {SITE.name} is a technology platform. Client funds are held and trades are executed by our partner broker,
            which holds an Australian Financial Services Licence (AFSL) issued by ASIC. Retail clients of ASIC-licensed
            brokers receive negative balance protection, so you cannot lose more than the money in your account.
          </p>

          <h2 style={{ marginTop: 30 }}>Technology Risks</h2>
          <p>
            Although we use industry-leading security measures - SSL 256-bit encryption among them - no system is
            entirely immune to technical failure, cyber attack or human error. Safeguarding your account credentials
            remains your responsibility. We will never ask for your passwords, bank PINs or remote access to your
            device.
          </p>

          <h2 style={{ marginTop: 30 }}>Your Responsibility</h2>
          <p>
            Before you trade, take stock of your financial situation, experience and risk tolerance. Use the risk
            management tools on our <Link to="/risk-management-tools">Risk Management Tools</Link> page, trade only
            with capital you can afford to lose, and seek independent advice whenever you are in doubt.
          </p>
        </div>
      </section>
    </>
  );
}
