import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const WHY = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'It Keeps Going, 24/7/365',
    text: 'No human can monitor the market at every hour. AI can.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L4.5 13.5H11L9.5 22 19 9.5h-6.5z" />
      </svg>
    ),
    title: 'Speed Is Everything',
    text: 'Prices can move 10% within hours. AI responds within seconds.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    ),
    title: 'A Constant Stream of Data',
    text: 'Countless coins, charts and news updates. AI can take in all of it simultaneously.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6-1 1-1.5 2-1.5 3h-5c0-1-.5-2-1.5-3-1.5-1.5-3-3.5-3-6a7 7 0 0 1 7-7z" />
        <path d="M9.5 21h5" />
      </svg>
    ),
    title: 'Emotions Can Take Over',
    text: 'FOMO and panic selling are widespread. AI sticks to rules rather than emotions.',
  },
];

const FLOW = [
  ['Surveys the market', 'Monitors live prices, volume and order flow across leading coins.'],
  ['Gauges sentiment', 'Reviews news and the overall mood for hints of hype or fear.'],
  ['Locates a setup', 'Identifies trends, breakouts or reversals through machine learning.'],
  ['Checks your rules', 'Runs every idea against your stop-loss, take-profit and daily limits.'],
  ['Takes action or alerts', 'Places trades automatically in Automated mode, or sends a signal in Signal mode.'],
];

const STRATEGIES = [
  ['Following trends', 'Goes with strong moves in either direction', 'Markets with clear bull or bear trends'],
  ['Momentum and breakouts', 'Opens a trade as price clears a key level', 'Quick moves driven by news'],
  ['Trading in ranges (grid)', 'Purchases low and sells high within a set range', 'Flat, choppy conditions'],
  ['Gradual buying over time (DCA)', 'Adds small amounts at regular intervals', 'Patient, long-term investing'],
  ['Reading sentiment', 'Tracks news and overall market mood', 'Catching hype or fear early'],
];

const COINS = [
  ['Bitcoin (BTC)', 'The biggest cryptocurrency by market size and trading volume'],
  ['Ethereum (ETH)', 'Supports DeFi, NFTs and smart contracts'],
  ['Solana (SOL)', 'A quick, low-cost network with heavy trading activity'],
  ['XRP', 'Widely used for payments and transfers across borders'],
  ['Cardano (ADA)', 'A well-liked altcoin backed by an active developer base'],
];

const VS_BOT = [
  ['Getting started', 'API keys, configuration, sometimes code', 'Sign up and start, with guided setup'],
  ['Approach', 'You create or purchase one', 'AI selects according to market conditions'],
  ['Help and support', 'Forums and documentation', 'A dedicated account manager'],
  ['Risk management', 'Easy to set up incorrectly', 'Built in and easy to configure'],
  ['Available markets', 'Typically crypto only', 'Crypto, plus forex, stocks, gold and indices'],
];

const RISKS = [
  ['Severe volatility', 'Prices can drop fast within minutes. Always set a stop-loss.'],
  ['Sudden crashes', 'Rapid falls can cause losses before the market bounces back. Keep positions modest.'],
  ['No AI gets it right every time', 'What worked previously may fail going forward.'],
  [
    'Fraudulent schemes',
    <>
      Bogus “AI crypto bots” that promise guaranteed profits are widespread. Learn how to identify them in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const TAX = [
  ['Selling crypto into AUD', 'Counts as a taxable event'],
  ['Exchanging one coin for another', 'Also a taxable event'],
  ['Holding for more than 12 months', 'Investors may qualify for a 50% CGT discount'],
  ['Active frequent traders', 'May be viewed as operating a business and taxed on income'],
];

const FAQ = [
  [
    'Does AI crypto trading actually work?',
    <p key="a">
      AI can process data more quickly and trade without emotion, which helps plenty of traders remain disciplined.
      Still, it cannot read the market with perfect accuracy, and losses do occur.
    </p>,
  ],
  [
    'Is AI crypto trading a good choice for beginners?',
    <p key="a">Yes, provided you begin with small amounts. In Signal mode, Stakemoor Equity lets you approve every trade as you build experience.</p>,
  ],
  ['What amount do I need to get started?', <p key="a">On Stakemoor Equity, you can begin with AU$250.</p>],
  [
    'Are crypto trading bots and AI trading the same thing?',
    <p key="a">
      Not in every case. Simple bots stick to fixed rules, while AI trading applies machine learning to adjust to
      shifting market conditions.
    </p>,
  ],
  [
    'Can the AI keep trading crypto overnight?',
    <p key="a">Yes. Automated mode lets the AI trade 24/7 while staying within your limits.</p>,
  ],
  [
    'Are crypto trading profits taxed in Australia?',
    <p key="a">
      Yes. Profits are usually subject to CGT or income tax. Talk to a registered tax agent about your own circumstances.
    </p>,
  ],
];

export default function AICryptoTrading() {
  return (
    <>
      <Seo
        title="AI Crypto Trading in Australia | Trade Bitcoin 24/7 with Stakemoor Equity"
        description="Trade Bitcoin, Ethereum and more with an AI trading platform built for Australians. 24/7 scanning, built-in risk controls and a low AU$250 start."
      />

      <PageHero
        title="AI Crypto Trading in Australia: Smarter Ways to Trade Bitcoin and Altcoins"
        lead="The crypto market never shuts. Prices can leap or plunge at 3am on a Sunday. Stakemoor Equity's AI keeps a constant watch on crypto, identifies trading chances within seconds and acts within the limits you choose, so you can get on with your day instead of watching charts."
        bullets={[
          'Bitcoin, Ethereum, Solana plus others',
          'AI scanning the market 24/7',
          'Begin from AU$250',
          'Stop-loss and daily limits built in',
        ]}
        chips={[
          ['BTC/USD', '68,410', '+1.84%', true],
          ['ETH/USD', '3,215.80', '-0.41%', false],
          ['SOL/USD', '182.44', '+2.15%', true],
        ]}
        cta="Start Trading Crypto with AI"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>AI Crypto Trading Explained</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI crypto trading applies artificial intelligence to study cryptocurrency markets and either place trades
            or suggest them. The AI examines price charts, trading volume, market news and social sentiment, then
            detects patterns and generates buy or sell signals. It can act automatically or alert you so the choice
            stays in your hands.
          </div>
        </div>
      </section>

      {/* Why AI + crypto - stat + icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why AI and Crypto Work So Well Together</h2>
          <p className="lead">
            Crypto has become mainstream in Australia. A record 33% of Australians hold crypto, according to the
            Independent Reserve Cryptocurrency Index 2026. Yet crypto is also among the hardest markets to trade
            manually:
          </p>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {WHY.map((w) => (
              <div className="card" key={w.title}>
                <span className="icon-tile">{w.icon}</span>
                <h3>{w.title}</h3>
                <p style={{ marginBottom: 0 }}>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the AI trades - flow + live dashboard */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>The Way Stakemoor Equity’s AI Trades Crypto</h2>
              <div className="flow" style={{ marginTop: 22 }}>
                {FLOW.map(([title, text]) => (
                  <div className="flow-step" key={title}>
                    <span className="flow-num">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M15 7h6v6" />
                      </svg>
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p style={{ marginBottom: 0 }}>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 18 }}>
                See the full process on our <Link to="/how-it-works">How It Works</Link> page.
              </p>
            </div>
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* Strategies - rows with best-for notes */}
      <section className="section section-alt">
        <div className="container">
          <h2>Trading Strategies the AI Applies to Crypto</h2>
          <div style={{ marginTop: 22 }}>
            {STRATEGIES.map(([s, w, b]) => (
              <div className="protect-row" key={s}>
                <div style={{ flex: 1 }}>
                  <b>{s}</b>
                  <span>{w}</span>
                </div>
                <span className="protect-note">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coins - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Cryptocurrencies Available for AI Trading</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {COINS.slice(0, 4).map(([c, w]) => (
              <div className="fact-card" key={c}>
                <span className="fact-label">{c}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {w}
                </span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">{COINS[4][0]}</span>
              <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                {COINS[4][1]}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* vs DIY bot - comparison table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Stakemoor Equity Compared with a DIY Crypto Trading Bot</h2>
          <p className="lead">
            Plenty of crypto trading bots require coding skills, exchange API keys and hours of setup. Stakemoor Equity
            is designed to be more straightforward:
          </p>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>DIY crypto trading bot</th>
                  <th>Stakemoor Equity AI</th>
                </tr>
              </thead>
              <tbody>
                {VS_BOT.map(([row, diy, sm]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{diy}</td>
                    <td>{sm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Risks - full-width rows */}
      <section className="section">
        <div className="container">
          <h2>Crypto AI Trading Risks (and Ways to Handle Them)</h2>
          <p className="lead">AI is useful, yet crypto remains high risk. Understand these points before you begin:</p>
          <div style={{ marginTop: 22 }}>
            {RISKS.map(([title, text]) => (
              <div className="protect-row" key={title}>
                <span className="icon-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v5M12 17.5v.5" />
                  </svg>
                </span>
                <div>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 16 }}>
            Good habits: begin with the smallest amount, diversify across a few coins and check your results each week.
          </p>
        </div>
      </section>

      {/* Legal + tax */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is It Legal to Trade Crypto with AI in Australia?</h2>
          <p className="lead">
            Yes. Australians may use AI to trade crypto. Crypto exchanges are required to register with AUSTRAC, and
            anyone offering personal financial advice, including via AI, needs the appropriate licence from ASIC.
            Before you use a platform, find out who holds your funds and which licences they hold.
          </p>
          <h2 style={{ marginTop: 36 }}>A Short Guide to Crypto Tax in Australia</h2>
          <p className="lead">For Capital Gains Tax (CGT) purposes, the ATO treats crypto as property. Main points:</p>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {TAX.map(([t, w]) => (
              <div className="fact-card" key={t}>
                <span className="fact-label">{t}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {w}
                </span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            On Stakemoor Equity, you can download your trade history to pass on to your accountant. This is general
            information only, not tax advice.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Get Started in 3 Easy Steps</h2>
              <ul className="check-list">
                <li>Sign up free in 2 minutes.</li>
                <li>Add funds from AU$250.</li>
                <li>Choose your coins, define your limits and let the AI take over.</li>
              </ul>
              <p>
                You might also like: <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
                <Link to="/ai-gold-trading">AI Gold Trading</Link> |{' '}
                <Link to="/why-invest">Why Invest with Stakemoor Equity</Link>
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Questions About AI Crypto Trading</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Cryptocurrency trading is highly risky and prices can be extremely volatile. You could lose some or all of
            your deposit. Past performance does not guarantee future results. Stakemoor Equity does not provide
            financial or tax advice. Please read our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
