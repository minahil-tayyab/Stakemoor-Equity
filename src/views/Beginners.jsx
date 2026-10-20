import Link from 'next/link';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const STEPS = [
  {
    title: 'Step 1: Get Comfortable with the Basics',
    text: (
      <>
        Start by getting to know a handful of essential terms: signal, stop-loss, take-profit and leverage. Our{' '}
        <Link href="/what-is-ai-trading">What Is AI Trading</Link> guide explains each one in everyday language.
      </>
    ),
  },
  {
    title: 'Step 2: Work Out What You Can Afford to Lose',
    text: (
      <>
        Only trade with money whose loss would not affect your bills, savings or lifestyle. With Stakemoor Equity, you
        can begin with AU$250.
      </>
    ),
  },
  {
    title: 'Step 3: Pick a Platform That Is Licensed and Transparent',
    text: (
      <>
        Confirm that the broker holds an Australian Financial Services Licence (AFSL) on the ASIC Professional Register,
        and steer clear of anyone promising guaranteed profits.
      </>
    ),
  },
  {
    title: 'Step 4: Begin in Signal Mode',
    text: (
      <>
        Let the AI propose trades while you give the go-ahead for each one. You will see how it reaches decisions before
        giving it more control.
      </>
    ),
  },
  {
    title: 'Step 5: Establish Your Risk Limits',
    text: (
      <>
        Place a stop-loss on every trade, set a daily loss limit and keep the risk per trade small. Take a look at our{' '}
        <Link href="/risk-management-tools">Risk Management Tools</Link>.
      </>
    ),
  },
  {
    title: 'Step 6: Focus on Just 1–2 Markets',
    text: (
      <>
        Concentrate on markets you already understand. Trying to cover too many markets too early makes learning harder.
      </>
    ),
  },
  {
    title: 'Step 7: Check In Each Week, Then Fine-Tune',
    text: (
      <>
        Look over your results once a week. Speak with your account manager before altering settings or moving to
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
  ['Major forex (AUD/USD)', 'Low to moderate', '24/5', 'Steady, with plenty of learning resources'],
  ['Gold (XAU/USD)', 'Moderate', '~24/5', 'Popular and responds to clear news events'],
  ['Indices (ASX 200)', 'Moderate', 'During market hours', 'Spreads your risk across many companies'],
  ['Shares', 'Moderate to high', 'During market hours', 'Keep an eye out for earnings gaps'],
  ['Crypto', 'High', '24/7', 'Large swings, so begin very small'],
];

const WEEK = [
  ['Day 1', 'Sign up, confirm your identity and get acquainted with your account manager'],
  ['Day 2', 'Take a look around the dashboard and the demo account'],
  ['Day 3', 'Make your deposit and set your stop-loss, daily limit and per-trade risk'],
  ['Day 4', 'Switch on Signal mode for 1–2 markets'],
  ['Day 5', 'Give the go-ahead to your first small trade and follow how it is handled'],
  ['Day 6–7', 'Go through each trade: why it opened, how it closed and what you learned'],
];

const FAQ = [
  [
    'Is AI trading suitable for a complete beginner?',
    <p key="a">
      Yes. AI trading for beginners tends to work best on platforms designed for new traders, such as Stakemoor Equity,
      where you get guided setup, Signal mode and a dedicated account manager.
    </p>,
  ],
  [
    'Which AI trading platform suits beginners in Australia best?',
    <p key="a">
      Look for a broker licensed by ASIC, a low minimum deposit, straightforward risk controls, genuine human support
      and honest marketing that makes no promises about returns.
    </p>,
  ],
  [
    'What amount should a beginner invest?',
    <p key="a">Only an amount you are prepared to lose. A lot of beginners begin with the AU$250 minimum and build up gradually.</p>,
  ],
  [
    'How much time does learning take?',
    <p key="a">
      Most people pick up the basics within a few weeks, though building sound habits takes months. Go over your trades
      every week.
    </p>,
  ],
  [
    'Is automated trading a good idea for beginners?',
    <p key="a">
      Begin with Signal mode to understand how the AI operates, then think about Automated mode once you feel confident
      with your settings.
    </p>,
  ],
];

export default function Beginners() {
  return (
    <>
      <Seo
        title="AI Trading for Beginners: A 7-Step Guide for Australians (2026)"
        description="New to AI trading? Learn how to start safely in 7 steps: how much money you need, which markets suit beginners, risk limits and mistakes to avoid."
      />

      <PageHero
        title="AI Trading for Beginners: A Safe Way to Start in 7 Steps"
        lead="A finance degree or coding skills are not required to begin trading with AI. What you do need is a plan. This guide for beginners covers everything you should know, from making your first deposit to placing your first trade, minus the hype."
        cta="Start Free - Register in 2 Minutes"
      />

      {/* Quick answer */}
      <section className="section">
        <div className="container">
          <h2>Is AI Trading a Good Fit for Beginners?</h2>
          <p>
            Yes, AI trading can be a sensible place for beginners to start, because the AI handles the heavy research and
            sticks to rules without letting emotion interfere. What matters is starting small, using a stop-loss on every
            trade, approving trades yourself at the outset and picking a licensed platform. AI makes trading simpler, but
            risk remains.
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section section-alt">
        <div className="container">
          <h2>A 7-Step Roadmap for Getting Started with AI Trading</h2>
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
          <h2>What Starting Amount Do You Need?</h2>
          <p>
            You can begin AI trading on Stakemoor Equity with AU$250. A lot of traders apply the “1–2% rule”: never put
            more than 1–2% of your balance at risk on a single trade. Here is how that works out:
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Balance in your account</th>
                  <th>Risk on each trade at 1%</th>
                  <th>Risk on each trade at 2%</th>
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
            Keeping risk per trade small means a run of losses will not clear out your account, which gives you time to
            learn.
          </p>
        </div>
      </section>

      {/* Markets for beginners */}
      <section className="section section-alt">
        <div className="container">
          <h2>Which Markets Are a Good Fit for Beginners?</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Market</th>
                  <th>Volatility level</th>
                  <th>Trading hours</th>
                  <th>Notes for beginners</th>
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
            Take a closer look at each market: <Link href="/ai-forex-trading">AI Forex Trading</Link> |{' '}
            <Link href="/ai-gold-trading">AI Gold Trading</Link> |{' '}
            <Link href="/ai-stock-trading">AI Stock Trading</Link> |{' '}
            <Link href="/ai-crypto-trading">AI Crypto Trading</Link>
          </p>
        </div>
      </section>

      {/* First week plan */}
      <section className="section">
        <div className="container">
          <h2>A Simple Plan for Your First Week</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Your task</th>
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
          <h2>7 Mistakes Beginners Should Avoid</h2>
          <ul className="cross-list">
            <li>Using money you cannot afford to lose.</li>
            <li>Leaving out the stop-loss “just this once”.</li>
            <li>Relying on high leverage before you grasp how it works.</li>
            <li>Trying to recover losses by trading larger positions.</li>
            <li>Turning on full automation from day one.</li>
            <li>Watching every five minutes and letting emotions drive decisions.</li>
            <li>
              Putting faith in “signal groups” or “AI bots” that claim guaranteed profits. ASIC has issued repeated
              warnings about them.
            </li>
          </ul>
        </div>
      </section>

      {/* Expectations */}
      <section className="section">
        <div className="container">
          <h2>Keep Your Expectations Realistic</h2>
          <p>
            Trading carries risk, and ASIC research shows that most retail clients lose money trading CFDs. AI can help
            you remain disciplined and save time, but it cannot promise profits. Treat your first months as a learning
            period. Early success means sticking to your plan and protecting your balance, not chasing large gains.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="section section-alt">
        <div className="container">
          <h2>Checklist for Beginners Before the First Trade</h2>
          <ul className="check-list">
            <li>I am using only money I can afford to lose</li>
            <li>My broker has an ASIC licence (AFSL)</li>
            <li>A stop-loss is in place</li>
            <li>I am risking no more than 1–2% on each trade</li>
            <li>A daily loss limit is set</li>
            <li>I know where to pause trading</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Begin Your AI Trading Journey Today</h2>
              <p className="lead">
                Open your free account in 2 minutes. Your account manager will guide you in setting safe limits and
                placing your first trade with confidence.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Questions</h2>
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
