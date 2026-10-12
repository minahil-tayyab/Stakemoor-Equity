import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const TOOLS = [
  ['Stop-loss', 'Closes a trade at a set price if it moves against you', 'Caps the loss on each trade'],
  ['Take-profit', 'Closes a trade when your target is reached', 'Locks in gains before they disappear'],
  [
    'Trailing stop',
    'Moves your stop-loss up as the price moves in your favour',
    'Protects profits while letting winners run',
  ],
  [
    'Risk per trade',
    'Limits how much of your balance each trade can risk',
    'Stops one bad trade from hurting your account',
  ],
  ['Daily loss limit', 'Pauses trading once losses hit your set amount', 'Prevents a bad day turning into a bad month'],
  ['Max open trades', 'Caps how many trades run at once', 'Avoids overexposure'],
  ['Leverage control', 'Lets you choose lower leverage than the maximum', 'Reduces the size of swings'],
  ['News filter', 'Avoids new trades right before major announcements', 'Reduces surprise spikes'],
  ['Kill switch', 'Stops all automated trading in one click', 'Full control, any time'],
];

const SIZING = [
  ['Account balance', 'AU$1,000'],
  ['Risk per trade (1%)', 'AU$10'],
  ['Distance to stop-loss', '2%'],
  ['Position size', 'AU$500 (2% of AU$500 = AU$10)'],
];

const PROFILES = [
  ['Risk per trade', '0.5%', '1%', '2%'],
  ['Daily loss limit', '2% of balance', '3% of balance', '5% of balance'],
  ['Max open trades', '2', '4', '6'],
  ['Leverage', 'Low', 'Medium', 'Higher (within ASIC limits)'],
  ['Mode', 'Signal mode', 'Signal or Automated', 'Automated'],
];

const FAQ = [
  [
    'What are the most important trading risk management tools?',
    <p key="a">
      A stop-loss, a sensible risk per trade and a daily loss limit. Together, they keep single losses small and stop a
      bad day from snowballing.
    </p>,
  ],
  [
    'Can I lose more than I deposit?',
    <p key="a">
      No. Retail clients of ASIC-licensed brokers have negative balance protection, so losses can’t go beyond the
      money in your account.
    </p>,
  ],
  [
    'Does a stop-loss always close at my exact price?',
    <p key="a">
      Not always. In fast markets or price gaps, a trade can close at a worse price. This is called slippage.
    </p>,
  ],
  [
    'Can I change my risk settings later?',
    <p key="a">
      Yes. You can update your limits any time from your dashboard, and your account manager can help.
    </p>,
  ],
  [
    'What is the 1% rule in trading?',
    <p key="a">
      It means never risking more than 1% of your account balance on one trade, so a string of losses doesn’t wipe you
      out.
    </p>,
  ],
];

export default function RiskManagement() {
  return (
    <>
      <Seo
        title="Trading Risk Management Tools | Stop-Loss, Limits and Kill Switch | Stakemoor Equity"
        description="Explore Stakemoor Equity's trading risk management tools: stop-loss, take-profit, daily loss limits, position sizing and a one-click kill switch. Trade with AI, on your terms."
      />

      <PageHero
        title="Trading Risk Management Tools: Stay in Control of Every Trade"
        lead="Great trading isn't about winning every trade. It's about making sure the losing ones stay small. Stakemoor Equity gives you simple, powerful trading risk management tools, and the AI follows them on every single trade."
        bullets={[
          'Stop-loss and take-profit on every trade',
          'Daily loss limits that pause trading automatically',
          'One-click kill switch',
          'Negative balance protection through our ASIC-licensed broker',
        ]}
        cta="Start Trading with Built-In Protection"
      />

      {/* Why it matters */}
      <section className="section">
        <div className="container">
          <h2>Why Risk Management Matters</h2>
          <p>
            ASIC research shows most retail clients lose money trading CFDs. When ASIC brought in stronger protections
            such as leverage limits and negative balance protection, aggregate retail losses fell by 91% in the first
            six months. The lesson is simple: good risk controls make a real difference.
          </p>
          <p>
            That is why trading risk management tools are built into Stakemoor Equity from the start, not added as an
            extra.
          </p>
        </div>
      </section>

      {/* Tools table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Your Risk Management Toolkit</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>What it does</th>
                  <th>Why it helps</th>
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
          <h2>How Position Sizing Works</h2>
          <p>
            Position sizing means deciding how big each trade should be based on how much you’re willing to lose. Many
            traders follow the 1% rule: never risk more than 1% of their balance on a single trade.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Example</th>
                  <th>Value</th>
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
            Stakemoor Equity does this maths for you. Set your risk per trade, and the AI sizes every position to
            match.
          </p>
        </div>
      </section>

      {/* Risk/reward */}
      <section className="section section-alt">
        <div className="container">
          <h2>Understanding Risk and Reward</h2>
          <p>
            Every Stakemoor Equity trade has a planned risk (to the stop-loss) and a planned reward (to the
            take-profit). With a 1:2 risk/reward, you aim to make AU$20 for every AU$10 you risk. That means you don’t
            need to win every trade to stay on track, though results are never guaranteed and costs apply.
          </p>
        </div>
      </section>

      {/* Risk profiles */}
      <section className="section">
        <div className="container">
          <h2>Choose a Risk Profile That Fits You</h2>
          <p>
            Not sure where to start? Use one of these example settings as a guide, then adjust with your account
            manager. Choose a preset as a starting point, then adjust it with your account manager.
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
          <h2>Protections Built Into Your Account</h2>
          <ul className="check-list">
            <li>
              ASIC leverage limits: retail leverage is capped, for example 30:1 on major forex pairs, 20:1 on gold, 5:1
              on shares and 2:1 on crypto.
            </li>
            <li>Negative balance protection: you can’t lose more than the money in your account.</li>
            <li>Licensed broker: trades and funds are handled by Vertex Markets, AFSL 412345.</li>
            <li>Client money held separately: funds are held in a segregated client trust account.</li>
            <li>Full trade log: see why every trade was opened and how it was managed.</li>
          </ul>
          <p>
            Learn more about how automation works safely on our{' '}
            <Link to="/automated-trading">Automated Trading</Link> page.
          </p>
        </div>
      </section>

      {/* Diversification */}
      <section className="section">
        <div className="container">
          <h2>Spread Your Risk</h2>
          <p>
            Don’t rely on one market. Crypto, forex, gold and shares often react differently to the same news. Trading
            a mix, in small sizes, can help smooth out the ups and downs.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="section section-alt">
        <div className="container">
          <h2>Risk Checklist Before You Switch On Automation</h2>
          <ul className="check-list">
            <li>Stop-loss is set on every trade.</li>
            <li>Risk per trade is 1–2% or less.</li>
            <li>A daily loss limit is in place.</li>
            <li>Leverage is set to a level you understand.</li>
            <li>You know where the kill switch is.</li>
            <li>You’ll review results at least once a week.</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Trade with AI, on Your Terms</h2>
              <p className="lead">
                Create a free account and your account manager will help you set up your risk limits before your first
                trade.
              </p>
            </div>
            <RegistrationForm compact />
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
