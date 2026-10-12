import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const REASONS = [
  {
    title: '1. Trades Without Emotion',
    text: 'Fear and greed cause many trading mistakes, like panic selling or chasing a hype coin. Stakemoor Equity’s AI follows data and your rules, not emotions.',
  },
  {
    title: '2. Watches the Markets 24/7',
    text: 'Crypto trades all day, every day. Forex runs around the clock on weekdays. Stakemoor Equity keeps scanning while you work, sleep or spend time with family.',
  },
  {
    title: '3. Faster Than Manual Trading',
    text: 'The AI analyses prices, volume, trends and news in seconds. That speed helps you act on moves that a person might spot too late.',
  },
  {
    title: '4. Start Small with AU$250',
    text: 'You don’t need a large portfolio. A minimum deposit of AU$250 lets you test AI trading with an amount you are comfortable with.',
  },
  {
    title: '5. Diversify Across 5 Markets',
    text: 'Trade crypto, forex, stocks, commodities like gold, and indices like the ASX 200, all from one account. Spreading your trades can help reduce reliance on any single market.',
  },
  {
    title: '6. You Stay in Full Control',
    text: 'Set your stop-loss, take-profit and daily limits. Choose Automated or Signal mode. Pause trading any time with one click.',
  },
  {
    title: '7. Real People, Australian Focus',
    text: 'Every investor gets a dedicated account manager, support on Australian hours and deposits in AUD.',
  },
];

const COMPARE = [
  ['Market watching', 'Only when you are free', '24/7, automatically'],
  ['Speed', 'Minutes to hours', 'Seconds'],
  ['Emotion', 'Fear and greed can creep in', 'Rule-based decisions'],
  ['Data analysed', 'A few charts at a time', 'Thousands of data points'],
  ['Time needed', 'Hours each day', 'A few minutes a day'],
  ['Risk limits', 'Easy to ignore', 'Applied to every trade'],
];

const CAN = [
  'Save you hours of research and chart-watching',
  'Help you avoid emotional, impulsive trades',
  'Apply your risk rules to every single trade',
  'Give beginners a simple way to start',
];

const CANT = ['Guarantee profits. No AI or person can.', 'Remove market risk. Some trades will lose money.', 'Replace personal financial advice.'];

const FAQ = [
  [
    'Why invest with Stakemoor Equity instead of trading myself?',
    <p key="a">
      Stakemoor Equity watches markets 24/7, analyses data in seconds and follows your rules without emotion. It saves
      time and helps you stay disciplined.
    </p>,
  ],
  [
    'Is AI trading worth it in Australia?',
    <p key="a">
      For many people it is a useful tool, especially if they are short on time. But it is not a shortcut to
      guaranteed profit. Start small and set clear limits.
    </p>,
  ],
  [
    'Is Stakemoor Equity good for beginners?',
    <p key="a">
      Yes. The dashboard is simple, and every new user gets an account manager to help with setup.
    </p>,
  ],
  ['How much should I invest?', <p key="a">Start with an amount you can afford to lose. The minimum is AU$250.</p>],
  [
    'Can I lose money with Stakemoor Equity?',
    <p key="a">
      Yes. All trading carries risk. Stop-loss settings and negative balance protection help limit losses, but they
      cannot remove risk.
    </p>,
  ],
];

export default function WhyInvest() {
  return (
    <>
      <Seo
        title="Why Invest with Stakemoor Equity? 7 Benefits of AI Trading in Australia"
        description="Why invest with Stakemoor Equity? Discover 7 benefits of AI trading for Australians: 24/7 market scanning, emotion-free trades, a low AU$250 start and full risk control."
      />

      <PageHero
        title="Why Invest with Stakemoor Equity? Smarter Trading, Built for Australians"
        lead="Markets never sleep, but you have to. Stakemoor Equity gives everyday Australians an AI that watches the markets around the clock, spots opportunities fast and trades inside the limits you choose. Here is why more Australians are moving from guesswork to AI-assisted investing, and why Stakemoor Equity could be the right place to start."
        cta="Start Free - Register in 2 Minutes"
      />

      {/* Market context */}
      <section className="section">
        <div className="container">
          <h2>Why Australians Are Turning to AI Trading</h2>
          <p>
            Investing has changed. A record 33% of Australians now hold cryptocurrency, according to the Independent
            Reserve Cryptocurrency Index 2026. At the same time, markets move faster than ever, and most people simply
            don’t have hours each day to watch charts.
          </p>
          <p>
            That is where AI trading comes in. Instead of reacting late or trading on gut feeling, AI tools process
            huge amounts of market data in seconds and turn it into clear, rule-based decisions.
          </p>
        </div>
      </section>

      {/* 7 reasons */}
      <section className="section section-alt">
        <div className="container">
          <h2>7 Reasons to Invest with Stakemoor Equity</h2>
          <div className="grid-3">
            {REASONS.map((r) => (
              <div className="card" key={r.title}>
                <h3>{r.title}</h3>
                <p style={{ marginBottom: 0 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section">
        <div className="container">
          <h2>Manual Trading vs Investing with Stakemoor Equity AI</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Manual Trading</th>
                  <th>Stakemoor Equity AI</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, m, sm]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{m}</td>
                    <td>{sm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Honest expectations */}
      <section className="section section-alt">
        <div className="container">
          <h2>What Stakemoor Equity Can and Can’t Do</h2>
          <p>We believe honest expectations make better investors. So here is the truth:</p>
          <div className="grid-2">
            <div className="card">
              <h3>Stakemoor Equity can:</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {CAN.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Stakemoor Equity can’t:</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {CANT.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Investor protection */}
      <section className="section">
        <div className="container">
          <h2>Built with Australian Investor Protection in Mind</h2>
          <p>
            Stakemoor Equity works with Vertex Markets, which holds an Australian Financial Services Licence 412345.
            Under ASIC rules for retail clients trading CFDs, this means:
          </p>
          <ul className="check-list">
            <li>Leverage limits of 30:1 down to 2:1, depending on the asset</li>
            <li>Negative balance protection: you can’t lose more than the money in your account</li>
            <li>Standard margin close-out rules that help protect your balance</li>
            <li>Your funds are held by the broker, not by Stakemoor Equity</li>
          </ul>
          <p>
            Want to check us out first? Read our full <Link to="/review">Stakemoor Equity Review</Link>.
          </p>
        </div>
      </section>

      {/* Smart start tips */}
      <section className="section section-alt">
        <div className="container">
          <h2>5 Smart Ways to Start Investing with AI</h2>
          <ul className="check-list">
            <li>Start with the minimum. Begin with AU$250 and grow only when you are comfortable.</li>
            <li>Always set a stop-loss. Decide how much you are willing to lose before every trade.</li>
            <li>Spread your trades. Don’t put everything into one market or one coin.</li>
            <li>Try Signal mode first. Approve trades yourself while you learn how the AI thinks.</li>
            <li>Review weekly. Check your results and adjust your settings with your account manager.</li>
          </ul>
        </div>
      </section>

      {/* Who it's best for */}
      <section className="section">
        <div className="container">
          <h2>Who Is Stakemoor Equity Best For?</h2>
          <ul className="check-list">
            <li>Beginners who want guided, simple trade ideas</li>
            <li>Busy professionals who can’t watch markets all day</li>
            <li>Crypto investors looking for a smarter, 24/7 approach</li>
            <li>Experienced traders who want faster data and automation</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Ready to Invest Smarter?</h2>
              <p className="lead">
                Join Australians using AI to make clearer, faster trading decisions. Registration is free, takes 2
                minutes, and your account manager will help you every step of the way.
              </p>
              <p>
                Want to see the process first? Read <Link to="/how-it-works">How Stakemoor Equity Works</Link>.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Why Invest with Stakemoor Equity: FAQs</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Trading crypto, forex and CFDs involves high risk and may not suit every investor. You could lose some or
            all of your deposit. Past performance does not guarantee future results. Stakemoor Equity does not provide
            financial advice. Please read our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
