import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const STEPS = [
  {
    title: 'Step 1: Learn the Basics',
    text: (
      <>
        Understand a few key terms first: signal, stop-loss, take-profit and leverage. Our{' '}
        <Link to="/what-is-ai-trading">What Is AI Trading</Link> guide explains them in plain English.
      </>
    ),
  },
  {
    title: 'Step 2: Decide How Much You Can Afford to Lose',
    text: (
      <>
        Only trade money you could lose without it affecting your bills, savings or lifestyle. On Stakemoor Equity,
        you can start with AU$250.
      </>
    ),
  },
  {
    title: 'Step 3: Choose a Licensed, Transparent Platform',
    text: (
      <>
        Check that the broker holds an Australian Financial Services Licence (AFSL) on the ASIC Professional Register,
        and avoid anyone promising guaranteed profits.
      </>
    ),
  },
  {
    title: 'Step 4: Start in Signal Mode',
    text: (
      <>
        Let the AI suggest trades while you approve each one. You’ll learn how it thinks before handing over more
        control.
      </>
    ),
  },
  {
    title: 'Step 5: Set Your Risk Limits',
    text: (
      <>
        Set a stop-loss on every trade, a daily loss limit and a small risk per trade. See our{' '}
        <Link to="/risk-management-tools">Risk Management Tools</Link>.
      </>
    ),
  },
  {
    title: 'Step 6: Pick 1–2 Markets',
    text: (
      <>
        Focus on markets you understand. Spreading across too many markets too soon makes it harder to learn.
      </>
    ),
  },
  {
    title: 'Step 7: Review Weekly, Then Adjust',
    text: (
      <>
        Check your results once a week. Talk to your account manager before changing settings or switching to
        Automated mode.
      </>
    ),
  },
];

const MONEY = [
  ['AU$250', 'AU$2.50', 'AU$5.00'],
  ['AU$500', 'AU$5.00', 'AU$10.00'],
  ['AU$1,000', 'AU$10.00', 'AU$20.00'],
];

const MARKETS = [
  ['Major forex (AUD/USD)', 'Lower to medium', '24/5', 'Steady, lots of learning material'],
  ['Gold (XAU/USD)', 'Medium', '~24/5', 'Popular, reacts to clear news events'],
  ['Indices (ASX 200)', 'Medium', 'Market hours', 'Spread risk across many companies'],
  ['Shares', 'Medium to high', 'Market hours', 'Watch out for earnings gaps'],
  ['Crypto', 'High', '24/7', 'Big swings, start very small'],
];

const WEEK = [
  ['Day 1', 'Register, verify your ID and meet your account manager'],
  ['Day 2', 'Explore the dashboard and demo account'],
  ['Day 3', 'Deposit, set your stop-loss, daily limit and risk per trade'],
  ['Day 4', 'Turn on Signal mode for 1–2 markets'],
  ['Day 5', 'Approve your first small trade and watch how it is managed'],
  ['Day 6–7', 'Review every trade: why it opened, how it closed, what you learned'],
];

const FAQ = [
  [
    'Can a complete beginner use AI trading?',
    <p key="a">
      Yes. AI trading for beginners works best on platforms built for new traders, like Stakemoor Equity, with guided
      setup, Signal mode and a dedicated account manager.
    </p>,
  ],
  [
    'What is the best AI trading platform for beginners in Australia?',
    <p key="a">
      Look for an ASIC-licensed broker, a low minimum deposit, simple risk controls, real human support and honest,
      no-guarantee marketing.
    </p>,
  ],
  [
    'How much should a beginner invest?',
    <p key="a">Only what you can afford to lose. Many beginners start with the AU$250 minimum and grow slowly.</p>,
  ],
  [
    'How long does it take to learn?',
    <p key="a">
      Most people understand the basics in a few weeks, but building good habits takes months. Review your trades
      weekly.
    </p>,
  ],
  [
    'Should beginners use automated trading?',
    <p key="a">
      Start with Signal mode so you learn how the AI works, then consider Automated mode once you’re comfortable with
      your settings.
    </p>,
  ],
];

export default function Beginners() {
  return (
    <>
      <Seo
        title="AI Trading for Beginners: A 7-Step Guide for Australians (2026)"
        description="New to AI trading? Learn how to start safely in 7 simple steps: how much money you need, which markets suit beginners, how to set risk limits and the mistakes to avoid."
      />

      <PageHero
        title="AI Trading for Beginners: How to Start Safely in 7 Steps"
        lead="You don't need a finance degree or coding skills to start trading with AI. But you do need a plan. This AI trading for beginners guide walks you through everything a beginner should know, from your first deposit to your first trade, without the hype."
        cta="Start Free - Register in 2 Minutes"
      />

      {/* Quick answer */}
      <section className="section">
        <div className="container">
          <h2>Is AI Trading Good for Beginners?</h2>
          <p>
            Yes, AI trading can be a good starting point for beginners because the AI does the heavy research and
            follows rules without emotion. The key is to start small, use a stop-loss on every trade, approve trades
            yourself at first, and choose a licensed platform. AI makes trading easier, but it does not remove risk.
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section section-alt">
        <div className="container">
          <h2>Your 7-Step Roadmap to Start AI Trading</h2>
          <div className="grid-2">
            {STEPS.map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money maths */}
      <section className="section">
        <div className="container">
          <h2>How Much Money Do You Need to Start?</h2>
          <p>
            You can start AI trading on Stakemoor Equity with AU$250. Many traders use the “1–2% rule”: never risk
            more than 1–2% of your balance on one trade. Here is what that looks like:
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Account balance</th>
                  <th>Risk per trade at 1%</th>
                  <th>Risk per trade at 2%</th>
                </tr>
              </thead>
              <tbody>
                {MONEY.map(([b, r1, r2]) => (
                  <tr key={b}>
                    <td>{b}</td>
                    <td>{r1}</td>
                    <td>{r2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Small risk per trade means a few losses in a row won’t wipe out your account, giving you time to learn.
          </p>
        </div>
      </section>

      {/* Markets for beginners */}
      <section className="section section-alt">
        <div className="container">
          <h2>Which Markets Suit Beginners?</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Market</th>
                  <th>Volatility</th>
                  <th>Hours</th>
                  <th>Beginner notes</th>
                </tr>
              </thead>
              <tbody>
                {MARKETS.map(([m, v, h, n]) => (
                  <tr key={m}>
                    <td>{m}</td>
                    <td>{v}</td>
                    <td>{h}</td>
                    <td>{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 18 }}>
            Explore each market: <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
            <Link to="/ai-gold-trading">AI Gold Trading</Link> |{' '}
            <Link to="/ai-stock-trading">AI Stock Trading</Link> |{' '}
            <Link to="/ai-crypto-trading">AI Crypto Trading</Link>
          </p>
        </div>
      </section>

      {/* First week plan */}
      <section className="section">
        <div className="container">
          <h2>Your First Week: A Simple Plan</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Day</th>
                  <th>What to do</th>
                </tr>
              </thead>
              <tbody>
                {WEEK.map(([d, w]) => (
                  <tr key={d}>
                    <td>{d}</td>
                    <td>{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Mistakes */}
      <section className="section section-alt">
        <div className="container">
          <h2>7 Beginner Mistakes to Avoid</h2>
          <ul className="cross-list">
            <li>Trading money you can’t afford to lose.</li>
            <li>Skipping the stop-loss “just this once”.</li>
            <li>Using high leverage before you understand it.</li>
            <li>Chasing losses by trading bigger to win it back.</li>
            <li>Switching on full automation on day one.</li>
            <li>Checking every five minutes and reacting emotionally.</li>
            <li>
              Trusting “signal groups” or “AI bots” that promise guaranteed profits. ASIC has warned about these
              repeatedly.
            </li>
          </ul>
        </div>
      </section>

      {/* Expectations */}
      <section className="section">
        <div className="container">
          <h2>Set Realistic Expectations</h2>
          <p>
            Trading is risky, and ASIC research shows most retail clients lose money trading CFDs. AI can help you stay
            disciplined and save time, but it can’t promise profits. Think of your first months as learning time.
            Success early on means following your plan and protecting your balance, not making big gains.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="section section-alt">
        <div className="container">
          <h2>Beginner Checklist Before Your First Trade</h2>
          <ul className="check-list">
            <li>I’m only using money I can afford to lose</li>
            <li>My broker holds an ASIC licence (AFSL)</li>
            <li>I have a stop-loss set</li>
            <li>I’m risking 1–2% or less per trade</li>
            <li>I’ve set a daily loss limit</li>
            <li>I know how to pause trading</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Start Your AI Trading Journey Today</h2>
              <p className="lead">
                Create your free account in 2 minutes. Your account manager will help you set safe limits and place
                your first trade with confidence.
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
            This guide is general information only and does not consider your objectives, financial situation or needs.
            Trading crypto, forex, shares and CFDs involves high risk. Most retail clients lose money trading CFDs. You
            could lose some or all of your deposit. Past performance does not guarantee future results.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
