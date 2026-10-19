import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const TOOLS = [
  ['Stop-loss', 'Shuts a trade at a chosen price if the market moves against you', 'Limits the loss on every trade'],
  ['Take-profit', 'Shuts a trade once your target price is hit', 'Secures gains before they slip away'],
  [
    'Trailing stop',
    'Raises your stop-loss as the price moves in your favour',
    'Safeguards profits while letting winners run',
  ],
  [
    'Risk per trade',
    'Caps how much of your balance any single trade can risk',
    'Keeps one poor trade from damaging your account',
  ],
  ['Daily loss limit', 'Stops trading once losses reach the amount you set', 'Stops one bad day becoming a bad month'],
  ['Max open trades', 'Limits how many trades can run at the same time', 'Helps avoid overexposure'],
  ['Leverage control', 'Allows you to use lower leverage than the maximum', 'Shrinks the size of price swings'],
  ['News filter', 'Keeps new trades away in the moments before major announcements', 'Cuts down on surprise spikes'],
  ['Kill switch', 'Halts all automated trading with a single click', 'Complete control, whenever you need it'],
];

const SIZING = [
  ['Balance in your account', 'AU$1,000'],
  ['Risk on each trade (1%)', 'AU$10'],
  ['Stop-loss distance', '2%'],
  ['Size of the position', 'AU$500 (2% of AU$500 = AU$10)'],
];

const PROFILES = [
  ['Risk on each trade', '0.5%', '1%', '2%'],
  ['Daily loss cap', '2% of balance', '3% of balance', '5% of balance'],
  ['Maximum open trades', '2', '4', '6'],
  ['Leverage', 'Low', 'Moderate', 'Higher (within ASIC limits)'],
  ['Trading mode', 'Signal mode', 'Signal or Automated', 'Automated'],
];

const FAQ = [
  [
    'Which trading risk management tools matter most?',
    <p key="a">
      A stop-loss, a sensible risk per trade and a daily loss limit. Together, they keep individual losses small and
      prevent a bad day from snowballing.
    </p>,
  ],
  [
    'Is it possible to lose more than I deposit?',
    <p key="a">
      No. Retail clients of ASIC-licensed brokers benefit from negative balance protection, so losses cannot exceed the
      money in your account.
    </p>,
  ],
  [
    'Will a stop-loss always execute at my exact price?',
    <p key="a">
      Not always. In fast-moving markets or during price gaps, a trade can close at a worse price. This is known as
      slippage.
    </p>,
  ],
  [
    'Am I able to change my risk settings later?',
    <p key="a">
      Yes. You can update your limits at any time from your dashboard, and your account manager is there to help.
    </p>,
  ],
  [
    'How does the 1% rule work in trading?',
    <p key="a">
      It means never putting more than 1% of your account balance at risk on a single trade, so a run of losses does
      not wipe you out.
    </p>,
  ],
];

export default function RiskManagement() {
  return (
    <>
      <Seo
        title="Trading Risk Management Tools | Stop-Loss, Limits and Kill Switch | Stakemoor Equity"
        description="Explore Stakemoor Equity's risk management tools: stop-loss, take-profit, daily loss limits, position sizing and a one-click kill switch."
      />

      <PageHero
        title="Trading Risk Management Tools: Keep Every Trade Under Control"
        lead="Successful trading is not about winning on every trade. It is about keeping the losing ones small. With Stakemoor Equity you get straightforward, effective trading risk management tools, and the AI applies them to every single trade."
        bullets={[
          'A stop-loss and take-profit order on each trade',
          'Daily loss limits that automatically pause trading',
          'Kill switch available in one click',
          'Negative balance protection via our ASIC-licensed broker',
        ]}
        cta="Start Trading with Built-In Protection"
      />

      {/* Why it matters */}
      <section className="section">
        <div className="container">
          <h2>The Importance of Risk Management</h2>
          <p>
            ASIC research shows that most retail clients lose money trading CFDs. After ASIC introduced stronger
            protections such as leverage limits and negative balance protection, aggregate retail losses dropped by 91%
            in the first six months. The lesson is straightforward: sound risk controls make a real difference.
          </p>
          <p>
            That is why trading risk management tools come built into Stakemoor Equity from day one, rather than being
            added on as an extra.
          </p>
        </div>
      </section>

      {/* Tools table */}
      <section className="section section-alt">
        <div className="container">
          <h2>The Risk Management Tools at Your Disposal</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Function</th>
                  <th>Benefit</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map(([t, w, why]) => (
                  <tr key={t}>
                    <td>{t}</td>
                    <td>{w}</td>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Position sizing */}
      <section className="section">
        <div className="container">
          <h2>Understanding Position Sizing</h2>
          <p>
            Position sizing is the process of deciding how large each trade should be, based on the amount you are
            willing to lose. Many traders use the 1% rule: never risk more than 1% of their balance on a single trade.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Example</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {SIZING.map(([e, v]) => (
                  <tr key={e}>
                    <td>{e}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Stakemoor Equity takes care of the maths for you. Once you set your risk per trade, the AI sizes every
            position accordingly.
          </p>
        </div>
      </section>

      {/* Risk/reward */}
      <section className="section section-alt">
        <div className="container">
          <h2>Making Sense of Risk and Reward</h2>
          <p>
            Each Stakemoor Equity trade comes with a planned risk (down to the stop-loss) and a planned reward (up to
            the take-profit). At a 1:2 risk/reward ratio, you aim to earn AU$20 for every AU$10 you put at risk. That
            means winning every trade is not necessary to stay on course, although results are never guaranteed and
            costs apply.
          </p>
        </div>
      </section>

      {/* Risk profiles */}
      <section className="section">
        <div className="container">
          <h2>Pick a Risk Profile That Suits You</h2>
          <p>
            Unsure where to begin? Treat one of the example settings below as a guide, then refine it with your account
            manager. Choose a preset as your starting point and adjust it alongside your manager.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Setting</th>
                  <th>Conservative</th>
                  <th>Balanced</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                {PROFILES.map(([s, c, b, a]) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td>{c}</td>
                    <td>{b}</td>
                    <td>{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Platform protections */}
      <section className="section section-alt">
        <div className="container">
          <h2>Account Protections Included as Standard</h2>
          <ul className="check-list">
            <li>
              ASIC leverage limits: leverage for retail clients is capped, for example 30:1 on major forex pairs, 20:1
              on gold, 5:1 on shares and 2:1 on crypto.
            </li>
            <li>Negative balance protection: your losses cannot exceed the money in your account.</li>
            <li>Licensed broker: Vertex Markets, AFSL 412345, handles trades and funds.</li>
            <li>Client money held separately: your funds sit in a segregated client trust account.</li>
            <li>Full trade log: review why each trade was opened and how it was managed.</li>
          </ul>
          <p>
            To learn more about safe automation, visit our{' '}
            <Link to="/automated-trading">Automated Trading</Link> page.
          </p>
        </div>
      </section>

      {/* Diversification */}
      <section className="section">
        <div className="container">
          <h2>Diversify Your Risk</h2>
          <p>
            Avoid depending on a single market. Crypto, forex, gold and shares often respond differently to the same
            news. Trading a mix of them in small sizes can help smooth out the peaks and troughs.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="section section-alt">
        <div className="container">
          <h2>Checklist to Review Before Enabling Automation</h2>
          <ul className="check-list">
            <li>A stop-loss is in place on every trade.</li>
            <li>Risk on each trade is 1–2% or lower.</li>
            <li>A daily loss limit has been set.</li>
            <li>Leverage is set at a level you understand.</li>
            <li>You know where to find the kill switch.</li>
            <li>You will review results at least once each week.</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Trade with AI, on Your Own Terms</h2>
              <p className="lead">
                Create a free account and your account manager will help you establish your risk limits ahead of your
                first trade.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Risk Questions</h2>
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
