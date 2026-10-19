import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const REASONS = [
  {
    title: '1. Trades Free from Emotion',
    text: 'Fear and greed lead to many trading mistakes, such as panic selling or chasing a hyped coin. The AI behind Stakemoor Equity follows data and your rules, never emotions.',
  },
  {
    title: '2. Keeps Watch on Markets 24/7',
    text: 'Crypto trades every day, around the clock. Forex runs continuously on weekdays. Stakemoor Equity keeps scanning while you work, sleep or spend time with family.',
  },
  {
    title: '3. Quicker Than Trading Manually',
    text: 'The AI reviews prices, volume, trends and news within seconds. That speed helps you act on moves a person might notice too late.',
  },
  {
    title: '4. Begin Small with AU$250',
    text: 'A large portfolio is not necessary. With a minimum deposit of AU$250, you can test AI trading using an amount you are comfortable with.',
  },
  {
    title: '5. Spread Your Trades Across 5 Markets',
    text: 'Trade crypto, forex, stocks, commodities such as gold, and indices such as the ASX 200, all from a single account. Spreading your trades can reduce your reliance on any one market.',
  },
  {
    title: '6. You Remain Fully in Control',
    text: 'Set your stop-loss, take-profit and daily limits. Pick Automated or Signal mode. Pause trading at any moment with one click.',
  },
  {
    title: '7. Genuine People, Australian Focus',
    text: 'Every investor is assigned a dedicated account manager, receives support during Australian hours and makes deposits in AUD.',
  },
];

const COMPARE = [
  ['Market monitoring', 'Only when you have spare time', '24/7, automatically'],
  ['Reaction time', 'Minutes to hours', 'Seconds'],
  ['Emotion', 'Fear and greed may creep in', 'Decisions based on rules'],
  ['Data reviewed', 'A few charts at a time', 'Thousands of data points'],
  ['Time required', 'Hours every day', 'A few minutes each day'],
  ['Risk limits', 'Easy to overlook', 'Applied on every trade'],
];

const CAN = [
  'Save you hours of research and time spent watching charts',
  'Help you steer clear of emotional, impulsive trades',
  'Enforce your risk rules on every single trade',
  'Offer beginners a straightforward way to begin',
];

const CANT = ['Guarantee profits. Neither AI nor any person can.', 'Eliminate market risk. Some trades will lose money.', 'Take the place of personal financial advice.'];

const FAQ = [
  [
    'What makes Stakemoor Equity a better option than trading on my own?',
    <p key="a">
      Stakemoor Equity monitors markets 24/7, analyses data within seconds and follows your rules without emotion. It
      saves time and helps you stay disciplined.
    </p>,
  ],
  [
    'Does AI trading offer good value in Australia?',
    <p key="a">
      For many people it is a helpful tool, particularly when time is limited. It is not, however, a shortcut to
      guaranteed profit. Begin small and set clear limits.
    </p>,
  ],
  [
    'Is Stakemoor Equity suitable for beginners?',
    <p key="a">
      Yes. The dashboard is straightforward, and every new user is assigned an account manager to assist with setup.
    </p>,
  ],
  ['What amount should I invest?', <p key="a">Begin with a sum you can afford to lose. The minimum is AU$250.</p>],
  [
    'Is it possible to lose money with Stakemoor Equity?',
    <p key="a">
      Yes. Every form of trading carries risk. Stop-loss settings and negative balance protection help to limit losses,
      but they cannot remove risk.
    </p>,
  ],
];

export default function WhyInvest() {
  return (
    <>
      <Seo
        title="Why Invest with Stakemoor Equity? 7 Benefits of AI Trading in Australia"
        description="Why invest with Stakemoor Equity? Discover 7 benefits of AI trading for Australians: 24/7 scanning, emotion-free trades and a low AU$250 start."
      />

      <PageHero
        title="Why Invest with Stakemoor Equity? Smarter Trading for Australians"
        lead="Markets never stop, but you need to rest. Stakemoor Equity provides everyday Australians with an AI that monitors the markets around the clock, finds opportunities quickly and trades within the limits you choose. Here is why an increasing number of Australians are moving from guesswork to AI-assisted investing, and why Stakemoor Equity could be the right place to begin."
        cta="Start Free - Register in 2 Minutes"
      />

      {/* Market context */}
      <section className="section">
        <div className="container">
          <h2>Why More Australians Are Choosing AI Trading</h2>
          <p>
            Investing has evolved. According to the Independent Reserve Cryptocurrency Index 2026, a record 33% of
            Australians now hold cryptocurrency. At the same time, markets move faster than ever, and most people simply
            do not have hours each day to watch charts.
          </p>
          <p>
            This is where AI trading helps. Rather than reacting late or trading on gut feeling, AI tools process
            enormous amounts of market data within seconds and turn it into clear, rule-based decisions.
          </p>
        </div>
      </section>

      {/* 7 reasons */}
      <section className="section section-alt">
        <div className="container">
          <h2>7 Reasons to Choose Stakemoor Equity</h2>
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
          <h2>Trading Manually vs Investing with Stakemoor Equity AI</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Trading manually</th>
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
          <h2>What Stakemoor Equity Can and Cannot Do</h2>
          <p>We believe honest expectations produce better investors. So here is the truth:</p>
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
              <h3>Stakemoor Equity cannot:</h3>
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
          <h2>Designed with Australian Investor Protection in Mind</h2>
          <p>
            Stakemoor Equity works with Vertex Markets, which holds Australian Financial Services Licence 412345.
            For retail clients trading CFDs, ASIC rules mean:
          </p>
          <ul className="check-list">
            <li>Leverage capped from 30:1 down to 2:1, depending on the asset</li>
            <li>Negative balance protection: your losses cannot exceed the funds in your account</li>
            <li>Standard margin close-out rules that help safeguard your balance</li>
            <li>Your funds are held by the broker rather than by Stakemoor Equity</li>
          </ul>
          <p>
            Would you like to look into us first? Read our full <Link to="/review">Stakemoor Equity Review</Link>.
          </p>
        </div>
      </section>

      {/* Smart start tips */}
      <section className="section section-alt">
        <div className="container">
          <h2>5 Sensible Ways to Begin Investing with AI</h2>
          <ul className="check-list">
            <li>Begin at the minimum. Start with AU$250 and increase only once you feel comfortable.</li>
            <li>Always use a stop-loss. Before each trade, decide how much you are prepared to lose.</li>
            <li>Spread your trades. Avoid putting everything into a single market or coin.</li>
            <li>Try Signal mode first. Approve each trade yourself while you discover how the AI reasons.</li>
            <li>Review every week. Examine your results and adjust your settings together with your account manager.</li>
          </ul>
        </div>
      </section>

      {/* Who it's best for */}
      <section className="section">
        <div className="container">
          <h2>Who Benefits Most from Stakemoor Equity?</h2>
          <ul className="check-list">
            <li>Beginners looking for simple, guided trade ideas</li>
            <li>Busy professionals who cannot watch markets throughout the day</li>
            <li>Crypto investors seeking a more intelligent, 24/7 approach</li>
            <li>Experienced traders who want quicker data and automation</li>
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Prepared to Invest More Smartly?</h2>
              <p className="lead">
                Join Australians who use AI to make clearer, quicker trading decisions. Registration is free, takes 2
                minutes, and your account manager will support you every step of the way.
              </p>
              <p>
                Would you like to see the process first? Read <Link to="/how-it-works">How Stakemoor Equity Works</Link>.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Why Invest with Stakemoor Equity: Common Questions</h2>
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
