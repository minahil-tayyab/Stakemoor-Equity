import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const AI_TYPES = [
  ['Machine learning', 'Finds patterns in past price and volume data'],
  ['Natural language processing (NLP)', 'Reads news, reports and social posts to measure market mood'],
  ['Deep learning', 'Handles very large, complex data sets with many layers of analysis'],
  ['Reinforcement learning', 'Learns by trial and error which actions lead to better results'],
  ['Large language models (LLMs)', 'Summarise news and explain market events in plain English'],
];

const COMPARE = [
  ['Who decides', 'The trader', 'Fixed computer rules', 'Machine learning models'],
  ['Adapts to new conditions?', 'Yes, but slowly', 'No, rules stay fixed', 'Yes, models can adjust'],
  ['Speed', 'Minutes to hours', 'Milliseconds', 'Seconds or faster'],
  ['Emotion', 'Fear and greed can creep in', 'None', 'None'],
  ['Data it can handle', 'A few charts at a time', 'Set data inputs', 'Huge, mixed data (prices, news, sentiment)'],
];

const PROS_CONS = [
  [
    'Watches markets 24/7',
    'Removes emotional decisions',
    'Processes huge amounts of data',
    'Fast reactions to news',
    'Applies risk rules every time',
  ],
  [
    'Can lose money, sometimes quickly',
    'Models can fail when markets change suddenly',
    '“Overfitting”: looks great on past data, weak live',
    'Leverage magnifies losses',
    'Fake “AI bots” and scams are common',
  ],
];

const MYTHS = [
  ['“AI trading guarantees profits”', 'No system can guarantee profits. Treat any such claim as a red flag.'],
  ['“AI can predict the market”', 'AI finds probabilities, not certainties.'],
  ['“You need to be a coder”', 'Modern platforms let you use AI without writing any code.'],
  ['“It’s set and forget”', 'You still need to set limits and review results regularly.'],
];

const GLOSSARY = [
  ['Signal', 'A trade idea: buy or sell, with entry, stop-loss and target'],
  ['Stop-loss', 'An order that closes a trade to limit your loss'],
  ['Take-profit', 'An order that closes a trade at your profit target'],
  ['Leverage', 'Using borrowed funds to open a bigger position'],
  ['Backtesting', 'Testing a strategy on past market data'],
  ['Overfitting', 'When a model fits past data too closely and fails live'],
  ['Sentiment analysis', 'Measuring market mood from news and social posts'],
  ['Slippage', 'The difference between expected and actual trade price'],
];

const FAQ = [
  [
    'What is AI trading in simple words?',
    <p key="a">
      It is when a computer program uses artificial intelligence to study the markets and suggest or place trades for
      you, based on rules you set.
    </p>,
  ],
  [
    'Does AI trading actually work?',
    <p key="a">
      It can help traders be faster and more disciplined, but it does not remove risk. Results vary, and losses are
      part of trading.
    </p>,
  ],
  [
    'What is the difference between AI trading and a trading bot?',
    <p key="a">
      A basic trading bot follows fixed rules. AI trading uses machine learning, so it can adapt as market conditions
      change.
    </p>,
  ],
  [
    'Can beginners use AI trading?',
    <p key="a">Yes, as long as they start small, use stop-losses and choose a licensed, transparent platform.</p>,
  ],
  [
    'How much money do I need for AI trading?',
    <p key="a">It depends on the platform. On Stakemoor Equity, the minimum deposit is AU$250.</p>,
  ],
];

export default function WhatIsAITrading() {
  return (
    <>
      <Seo
        title="What Is AI Trading? How It Works, Pros, Risks (2026 Guide)"
        description="What is AI trading and how does it work? A plain-English guide to AI trading: how it differs from algorithmic trading, its benefits and risks, and how to choose a safe platform."
      />

      <PageHero
        title="What Is AI Trading? A Plain-English Guide for 2026"
        lead="You've probably heard that AI is changing how people invest. But what does AI trading actually mean, how does it work, and is it right for you? This guide explains it all in simple terms, including the parts most platforms don't talk about."
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is AI Trading?</h2>
          <p>
            AI trading is the use of artificial intelligence to analyse financial markets and make or suggest trades.
            AI models study large amounts of data, such as prices, news, economic reports and market sentiment, to find
            patterns. They then create trade signals or place trades automatically, based on rules the trader sets.
          </p>
          <div className="stat-quote">In short: AI does the research and the watching. You set the goals and the limits.</div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Does AI Trading Work?</h2>
          <ul className="check-list">
            <li>Data collection: the AI gathers live prices, volume, company results, economic data and news.</li>
            <li>Analysis: machine learning models look for patterns that have often come before price moves.</li>
            <li>Signal: when a setup appears, the AI creates a trade idea with an entry, stop-loss and target.</li>
            <li>Execution: the trade is placed automatically or sent to the trader to approve.</li>
            <li>Learning: results feed back into the model so it can adjust to changing markets.</li>
          </ul>
        </div>
      </section>

      {/* Types of AI */}
      <section className="section">
        <div className="container">
          <h2>Types of AI Used in Trading</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>AI type</th>
                  <th>What it does in trading</th>
                </tr>
              </thead>
              <tbody>
                {AI_TYPES.map(([t, w]) => (
                  <tr key={t}>
                    <td>{t}</td>
                    <td>{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section section-alt">
        <div className="container">
          <h2>AI Trading vs Algorithmic Trading vs Manual Trading</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Manual trading</th>
                  <th>Algorithmic trading</th>
                  <th>AI trading</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, m, a, ai]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{m}</td>
                    <td>{a}</td>
                    <td>{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 18 }}>
            Algorithmic trading is already the norm for professionals. ASIC estimates around 85% of ASX share trading
            volume is algorithmic. AI trading takes this further by letting the system learn and adapt.
          </p>
        </div>
      </section>

      {/* Adoption */}
      <section className="section">
        <div className="container">
          <h2>Who Uses AI Trading Today?</h2>
          <ul className="check-list">
            <li>Big institutions: banks, hedge funds and market makers use AI for speed and scale.</li>
            <li>
              Retail investors: in an April 2026 Investing.com survey, 62% of retail investors said they had used AI
              tools to help make investment decisions.
            </li>
            <li>
              Young Australians: ASIC’s 2026 research found 18% of Gen Z Australians rely on AI tools for money
              decisions, and ASIC urges them to sense-check what AI tells them.
            </li>
          </ul>
        </div>
      </section>

      {/* Pros and cons */}
      <section className="section section-alt">
        <div className="container">
          <h2>Benefits and Risks of AI Trading</h2>
          <div className="compare">
            <div className="card">
              <h3>Benefits</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[0].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Risks</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[1].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Myths */}
      <section className="section">
        <div className="container">
          <h2>AI Trading Myths vs Facts</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Myth</th>
                  <th>Fact</th>
                </tr>
              </thead>
              <tbody>
                {MYTHS.map(([m, f]) => (
                  <tr key={m}>
                    <td>{m}</td>
                    <td>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Legit / legal */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is AI Trading Legit and Legal in Australia?</h2>
          <p>
            Yes. AI trading is legal in Australia and used across the market. But not every platform is legitimate. In
            2025, Australians reported $837.7 million in investment scam losses (ACCC), and many scams use “AI trading”
            as a hook. A legitimate platform should:
          </p>
          <ul className="check-list">
            <li>Use a broker with an Australian Financial Services Licence (AFSL) from ASIC</li>
            <li>Clearly show its company name, ABN and address</li>
            <li>Never promise guaranteed or fixed returns</li>
            <li>Let you set your own risk limits and withdraw your money</li>
            <li>Explain fees and risks openly</li>
          </ul>
        </div>
      </section>

      {/* Choose a platform */}
      <section className="section">
        <div className="container">
          <h2>How to Choose an AI Trading Platform</h2>
          <ul className="check-list">
            <li>Check the licence on the ASIC Professional Register.</li>
            <li>Look for real risk controls: stop-loss, daily limits and a kill switch.</li>
            <li>Check transparency: can you see why each trade was made?</li>
            <li>Start small: a low minimum deposit lets you test before committing more.</li>
            <li>Test support: call or email before you sign up.</li>
          </ul>
          <p>
            See how Stakemoor Equity measures up in our <Link to="/review">Stakemoor Equity Review</Link>, or learn
            about our <Link to="/risk-management-tools">Risk Management Tools</Link>.
          </p>
        </div>
      </section>

      {/* Glossary */}
      <section className="section section-alt">
        <div className="container">
          <h2>AI Trading Glossary</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                {GLOSSARY.map(([t, m]) => (
                  <tr key={t}>
                    <td>{t}</td>
                    <td>{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Soft CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Ready to Try AI Trading?</h2>
              <p className="lead">
                New to trading? Start with our step-by-step{' '}
                <Link to="/ai-trading-for-beginners">AI Trading for Beginners</Link> guide. Or create a free Stakemoor
                Equity account and an account manager will walk you through it.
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
            This page is general information only and does not consider your objectives, financial situation or needs.
            Trading crypto, forex, shares and CFDs involves high risk. Most retail clients lose money trading CFDs. You
            could lose some or all of your deposit. Past performance does not guarantee future results.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
