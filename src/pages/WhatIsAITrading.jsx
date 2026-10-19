import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const AI_TYPES = [
  ['Machine learning', 'Detects patterns in historical price and volume data'],
  ['Natural language processing (NLP)', 'Scans news, reports and social posts to gauge market mood'],
  ['Deep learning', 'Works through very large, complex data sets using many layers of analysis'],
  ['Reinforcement learning', 'Learns through trial and error which actions produce better outcomes'],
  ['Large language models (LLMs)', 'Condense news and explain market events in everyday language'],
];

const COMPARE = [
  ['Who makes the call', 'The trader', 'Predefined computer rules', 'Machine learning models'],
  ['Adjusts to new conditions?', 'Yes, but slowly', 'No, the rules remain fixed', 'Yes, models can adapt'],
  ['Speed', 'Minutes to hours', 'Milliseconds', 'Seconds or quicker'],
  ['Emotion', 'Fear and greed may creep in', 'None', 'None'],
  ['Data capacity', 'A few charts at a time', 'Predefined data inputs', 'Vast, varied data (prices, news, sentiment)'],
];

const PROS_CONS = [
  [
    'Watches the markets 24/7',
    'Takes emotion out of decisions',
    'Handles enormous volumes of data',
    'Responds to news quickly',
    'Enforces your risk rules every time',
  ],
  [
    'Can lose money, at times quickly',
    'Models may break down when markets shift abruptly',
    '“Overfitting”: performs well on historical data but poorly in live conditions',
    'Leverage can amplify losses',
    'Fraudulent “AI bots” and scams are widespread',
  ],
];

const MYTHS = [
  ['“AI trading is guaranteed to make a profit”', 'No system can guarantee profits. Any claim like this should be treated as a warning sign.'],
  ['“AI is able to predict the market”', 'AI works with probabilities, not certainties.'],
  ['“You have to know how to code”', 'Today’s platforms let you use AI without writing a single line of code.'],
  ['“It runs itself with no effort”', 'You still need to set limits and review your results on a regular basis.'],
];

const GLOSSARY = [
  ['Signal', 'A trade suggestion: buy or sell, including entry, stop-loss and target'],
  ['Stop-loss', 'An order that shuts a trade to cap your loss'],
  ['Take-profit', 'An order that shuts a trade once your profit target is reached'],
  ['Leverage', 'Using borrowed capital to open a larger position'],
  ['Backtesting', 'Running a strategy against historical market data'],
  ['Overfitting', 'When a model matches historical data so closely that it underperforms in live trading'],
  ['Sentiment analysis', 'Gauging market mood from news and social media posts'],
  ['Slippage', 'The gap between the expected price of a trade and the price actually received'],
];

const FAQ = [
  [
    'How would you explain AI trading in simple terms?',
    <p key="a">
      It is when a computer program applies artificial intelligence to study the markets and either suggests or places
      trades for you, following rules you have set.
    </p>,
  ],
  [
    'Is AI trading genuinely effective?',
    <p key="a">
      It can help traders act faster and with more discipline, but it does not eliminate risk. Results vary, and losses
      are a normal part of trading.
    </p>,
  ],
  [
    'How does AI trading differ from a trading bot?',
    <p key="a">
      A basic trading bot follows rules that are fixed. AI trading relies on machine learning, so it can adapt as market
      conditions shift.
    </p>,
  ],
  [
    'Is AI trading suitable for beginners?',
    <p key="a">Yes, provided they begin small, use stop-losses and choose a licensed, transparent platform.</p>,
  ],
  [
    'What amount do I need to start AI trading?',
    <p key="a">That depends on the platform. At Stakemoor Equity, the minimum deposit is AU$250.</p>,
  ],
];

export default function WhatIsAITrading() {
  return (
    <>
      <Seo
        title="What Is AI Trading? How It Works, Pros, Risks (2026 Guide)"
        description="What is AI trading and how does it work? A plain-English guide covering its benefits, risks and how it differs from algorithmic trading."
      />

      <PageHero
        title="What Is AI Trading? A Simple Guide for 2026"
        lead="You have likely heard that AI is changing the way people invest. But what does AI trading really mean, how does it work, and could it suit you? This guide explains everything in straightforward terms, including the parts many platforms leave out."
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Exactly Is AI Trading?</h2>
          <p>
            AI trading refers to the use of artificial intelligence to analyse financial markets and either place or
            suggest trades. AI models examine large volumes of data, including prices, news, economic reports and market
            sentiment, in order to find patterns. They then produce trade signals or place trades automatically,
            following the rules the trader sets.
          </p>
          <div className="stat-quote">Put simply: the AI handles the research and the watching. You define the goals and the limits.</div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Does AI Trading Operate?</h2>
          <ul className="check-list">
            <li>Data gathering: the AI collects live prices, volume, company results, economic data and news.</li>
            <li>Analysis: machine learning models search for patterns that have frequently preceded price movements.</li>
            <li>Signal: once a setup emerges, the AI builds a trade idea complete with an entry, stop-loss and target.</li>
            <li>Execution: the trade is either placed automatically or passed to the trader for approval.</li>
            <li>Learning: results are fed back into the model, allowing it to adapt as markets change.</li>
          </ul>
        </div>
      </section>

      {/* Types of AI */}
      <section className="section">
        <div className="container">
          <h2>AI Techniques Used in Trading</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Type of AI</th>
                  <th>Its role in trading</th>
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
          <h2>AI Trading, Algorithmic Trading and Manual Trading Compared</h2>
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
            Algorithmic trading is already standard among professionals. ASIC estimates that around 85% of ASX share
            trading volume is algorithmic. AI trading goes further by enabling the system to learn and adapt.
          </p>
        </div>
      </section>

      {/* Adoption */}
      <section className="section">
        <div className="container">
          <h2>Who Is Using AI Trading Today?</h2>
          <ul className="check-list">
            <li>Large institutions: banks, hedge funds and market makers rely on AI for speed and scale.</li>
            <li>
              Retail investors: in an April 2026 Investing.com survey, 62% of retail investors reported having used AI
              tools to support their investment decisions.
            </li>
            <li>
              Young Australians: ASIC’s 2026 research found that 18% of Gen Z Australians turn to AI tools for money
              decisions, and ASIC encourages them to question and verify what AI tells them.
            </li>
          </ul>
        </div>
      </section>

      {/* Pros and cons */}
      <section className="section section-alt">
        <div className="container">
          <h2>The Benefits and Risks of AI Trading</h2>
          <div className="compare">
            <div className="card">
              <h3>Advantages</h3>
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
          <h2>AI Trading: Myths and Facts</h2>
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
          <h2>Is AI Trading Legal and Legitimate in Australia?</h2>
          <p>
            Yes. AI trading is lawful in Australia and widely used across the market. Not every platform, however, is
            legitimate. In 2025, Australians reported $837.7 million in investment scam losses (ACCC), and many scams
            use “AI trading” as a hook. A genuine platform should:
          </p>
          <ul className="check-list">
            <li>Work with a broker that holds an Australian Financial Services Licence (AFSL) from ASIC</li>
            <li>Display its company name, ABN and address clearly</li>
            <li>Never promise fixed or guaranteed returns</li>
            <li>Allow you to set your own risk limits and withdraw your money</li>
            <li>Explain fees and risks transparently</li>
          </ul>
        </div>
      </section>

      {/* Choose a platform */}
      <section className="section">
        <div className="container">
          <h2>Choosing the Right AI Trading Platform</h2>
          <ul className="check-list">
            <li>Verify the licence on the ASIC Professional Register.</li>
            <li>Seek genuine risk controls: stop-loss, daily limits and a kill switch.</li>
            <li>Assess transparency: can you see the reason behind each trade?</li>
            <li>Begin small: a low minimum deposit lets you test the waters before committing more.</li>
            <li>Try the support: call or email before you sign up.</li>
          </ul>
          <p>
            Find out how Stakemoor Equity compares in our <Link to="/review">Stakemoor Equity Review</Link>, or read
            about our <Link to="/risk-management-tools">Risk Management Tools</Link>.
          </p>
        </div>
      </section>

      {/* Glossary */}
      <section className="section section-alt">
        <div className="container">
          <h2>Glossary of AI Trading Terms</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Term</th>
                  <th>Definition</th>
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
                            <h2>Keen to Give AI Trading a Try?</h2>
              <p className="lead">
                New to trading? Begin with our step-by-step{' '}
                <Link to="/ai-trading-for-beginners">AI Trading for Beginners</Link> guide. Or open a free Stakemoor
                Equity account and an account manager will walk you through everything.
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Questions About AI Trading</h2>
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
