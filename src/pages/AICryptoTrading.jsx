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
    title: 'It Runs 24/7/365',
    text: 'No person can watch it all the time. AI can.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L4.5 13.5H11L9.5 22 19 9.5h-6.5z" />
      </svg>
    ),
    title: 'It Moves Fast',
    text: 'Prices can swing 10% in hours. AI reacts in seconds.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    ),
    title: 'A Flood of Data',
    text: 'Thousands of coins, charts and news posts. AI can process it all at once.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a7 7 0 0 1 7 7c0 2.5-1.5 4.5-3 6-1 1-1.5 2-1.5 3h-5c0-1-.5-2-1.5-3-1.5-1.5-3-3.5-3-6a7 7 0 0 1 7-7z" />
        <path d="M9.5 21h5" />
      </svg>
    ),
    title: 'Emotions Run High',
    text: 'FOMO and panic selling are common. AI follows rules, not feelings.',
  },
];

const FLOW = [
  ['Scans the market', 'Tracks live prices, volume and order flow across major coins.'],
  ['Reads sentiment', 'Checks news and market mood for signs of hype or fear.'],
  ['Finds a setup', 'Spots trends, breakouts or reversals using machine learning.'],
  ['Applies your rules', 'Filters every idea through your stop-loss, take-profit and daily limits.'],
  ['Acts or alerts', 'Trades automatically in Automated mode or sends a signal in Signal mode.'],
];

const STRATEGIES = [
  ['Trend following', 'Rides strong upward or downward moves', 'Clear bull or bear markets'],
  ['Breakout / momentum', 'Enters when price breaks a key level', 'Fast, news-driven moves'],
  ['Range (grid) trading', 'Buys low and sells high inside a price range', 'Sideways, choppy markets'],
  ['Dollar-cost averaging (DCA)', 'Buys in small amounts over time', 'Long-term, lower-stress investing'],
  ['Sentiment analysis', 'Reads news and market mood', 'Spotting hype or fear early'],
];

const COINS = [
  ['Bitcoin (BTC)', 'The largest and most traded crypto'],
  ['Ethereum (ETH)', 'Powers DeFi, NFTs and smart contracts'],
  ['Solana (SOL)', 'Fast, low-fee network with high trading volume'],
  ['XRP', 'Popular for payments and cross-border use'],
  ['Cardano (ADA)', 'Popular altcoin with a strong developer community'],
];

const VS_BOT = [
  ['Setup', 'API keys, settings, sometimes code', 'Register and go, with guided setup'],
  ['Strategy', 'You build or buy one', 'AI chooses based on market conditions'],
  ['Support', 'Forums and help docs', 'Dedicated account manager'],
  ['Risk controls', 'Easy to misconfigure', 'Built in and simple to set'],
  ['Markets', 'Usually crypto only', 'Crypto plus forex, stocks, gold and indices'],
];

const RISKS = [
  ['Extreme volatility', 'Prices can fall sharply in minutes. Always use a stop-loss.'],
  ['Flash crashes', 'Sudden drops can trigger losses before markets recover. Keep position sizes small.'],
  ['No AI is perfect', 'Strategies that worked in the past may not work in the future.'],
  [
    'Scams',
    <>
      Fake “AI crypto bots” promising guaranteed returns are common. Read how to spot them in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const TAX = [
  ['Selling crypto for AUD', 'A taxable event'],
  ['Swapping one coin for another', 'Also taxable'],
  ['Holding over 12 months', 'Investors may get a 50% CGT discount'],
  ['Frequent traders', 'May be treated as running a business and taxed on income'],
];

const FAQ = [
  [
    'Does AI crypto trading really work?',
    <p key="a">
      AI can analyse data faster and trade without emotion, which helps many traders stay disciplined. But it cannot
      predict the market perfectly, and losses still happen.
    </p>,
  ],
  [
    'Is trading crypto with AI good for beginners?',
    <p key="a">Yes, if you start small. Stakemoor Equity’s Signal mode lets you approve each trade while you learn.</p>,
  ],
  ['How much do I need to start?', <p key="a">You can start with AU$250 on Stakemoor Equity.</p>],
  [
    'Is a crypto trading bot the same as AI trading?',
    <p key="a">
      Not always. Basic bots follow fixed rules. AI trading uses machine learning to adapt to changing market
      conditions.
    </p>,
  ],
  [
    'Can AI trade crypto while I sleep?',
    <p key="a">Yes. In Automated mode, the AI trades 24/7 within your limits.</p>,
  ],
  [
    'Do I pay tax on crypto trading profits in Australia?',
    <p key="a">
      Yes. Gains are generally subject to CGT or income tax. Speak with a registered tax agent for your situation.
    </p>,
  ],
];

export default function AICryptoTrading() {
  return (
    <>
      <Seo
        title="AI Crypto Trading in Australia | Trade Bitcoin 24/7 with Stakemoor Equity"
        description="Trade Bitcoin, Ethereum and more with an AI trading platform built for Australians. 24/7 market scanning, built-in risk controls and a low AU$250 start. Register free."
      />

      <PageHero
        title="AI Crypto Trading in Australia: Trade Bitcoin and Altcoins Smarter"
        lead="Crypto never closes. Prices can jump or crash at 3am on a Sunday. Stakemoor Equity's AI watches the crypto market around the clock, spots trading opportunities in seconds and acts inside the limits you set, so you don't have to stare at charts all day."
        bullets={[
          'Bitcoin, Ethereum, Solana and more',
          '24/7 AI market scanning',
          'Start from AU$250',
          'Built-in stop-loss and daily limits',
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
          <h2>What Is AI Crypto Trading?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI crypto trading uses artificial intelligence to analyse cryptocurrency markets and place or suggest
            trades. The AI studies price charts, trading volume, market news and social sentiment, then spots patterns
            and creates buy or sell signals. It can trade automatically or alert you so you decide.
          </div>
        </div>
      </section>

      {/* Why AI + crypto — stat + icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why AI and Crypto Are a Strong Match</h2>
          <p className="lead">
            Crypto is now mainstream in Australia. A record 33% of Australians hold crypto, according to the
            Independent Reserve Cryptocurrency Index 2026. But crypto is also one of the hardest markets to trade by
            hand:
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

      {/* How the AI trades — flow + live dashboard */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>How Stakemoor Equity’s AI Trades Crypto</h2>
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

      {/* Strategies — rows with best-for notes */}
      <section className="section section-alt">
        <div className="container">
          <h2>Crypto Trading Strategies the AI Uses</h2>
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

      {/* Coins — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Cryptocurrencies You Can Trade with AI</h2>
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

      {/* vs DIY bot — comparison table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Stakemoor Equity vs a DIY Crypto Trading Bot</h2>
          <p className="lead">
            Many crypto trading bots need coding skills, exchange API keys and hours of setup. Stakemoor Equity is
            built to be simpler:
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

      {/* Risks — full-width rows */}
      <section className="section">
        <div className="container">
          <h2>Risks of Trading Crypto with AI (and How to Manage Them)</h2>
          <p className="lead">AI can help, but crypto is still high risk. Know these before you start:</p>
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
            Smart habits: start with the minimum, spread across several coins, and review your results weekly.
          </p>
        </div>
      </section>

      {/* Legal + tax */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is AI Crypto Trading Legal in Australia?</h2>
          <p className="lead">
            Yes. Using AI to trade crypto is legal in Australia. Crypto exchanges must register with AUSTRAC, and
            anyone giving personal financial advice, including through AI, must hold the right licence from ASIC.
            Before using any platform, check who holds your funds and what licences they have.
          </p>
          <h2 style={{ marginTop: 36 }}>Crypto Tax in Australia: Quick Guide</h2>
          <p className="lead">The ATO treats crypto as property for Capital Gains Tax (CGT). Key points:</p>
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
            Stakemoor Equity lets you download your trade history to share with your accountant. This is general
            information, not tax advice.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Get Started in 3 Simple Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Pick your coins, set your limits and let the AI get to work.</li>
              </ul>
              <p>
                Also explore: <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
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
          <h2>Frequently Asked Questions</h2>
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
