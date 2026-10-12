import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const WHY = [
  {
    stat: 'US$5,595',
    text: 'Record gold price in January 2026, before a sharp correction of about 26% by October. Volatility creates trading opportunities.',
  },
  {
    stat: '289t',
    text: 'Central banks bought 289 tonnes of gold in Q2 2026, up 62% on a year earlier (World Gold Council).',
  },
  {
    stat: 'Safe haven',
    text: 'Investors often turn to gold during market stress, inflation or conflict.',
  },
  {
    stat: '293t',
    text: 'Australia was the world’s third-largest gold producer in 2025 and holds the largest known gold reserves.',
  },
];

const DRIVERS = [
  ['US interest rates', 'Higher rates often pressure gold; rate cuts can lift it'],
  ['US dollar', 'A stronger USD usually weighs on gold prices'],
  ['Inflation', 'High inflation tends to support gold demand'],
  ['Geopolitical risk', 'Wars and crises often push investors toward gold'],
  ['Central bank buying', 'Large purchases support long-term demand'],
  ['AUD/USD (for Australians)', 'A weaker AUD can raise the gold price in AUD terms'],
];

const FLOW = [
  ['Tracks key data', 'US Fed decisions, inflation reports, jobs data and the US dollar index.'],
  ['Reads the chart', 'Trends, support and resistance, and momentum across timeframes.'],
  ['Watches the news', 'Geopolitical events and market mood (risk-on or risk-off).'],
  ['Applies your rules', 'Every trade must pass your stop-loss, take-profit and daily limits.'],
  ['Acts or alerts', 'Trades automatically in Automated mode, or sends a signal in Signal mode.'],
];

const INSTRUMENTS = [
  ['XAU/USD', 'Gold priced in US dollars, the global benchmark'],
  ['XAU/AUD', 'Gold priced in Australian dollars'],
  ['XAG/USD (Silver)', 'Gold’s more volatile “little brother”'],
  ['XPT/USD (Platinum)', 'A rarer precious metal that moves with industrial demand'],
];

const COMPARE = [
  ['Own real gold?', 'Yes', 'Indirectly', 'No', 'No'],
  ['Storage needed?', 'Yes', 'No', 'No', 'No'],
  ['Profit if price falls?', 'No', 'No', 'No', 'Possible'],
  ['Trading hours', 'Dealer hours', 'ASX hours', 'ASX hours', 'Nearly 24/5'],
  ['Leverage', 'No', 'No', 'No', 'Yes (higher risk)'],
  ['Best for', 'Long-term holding', 'Simple exposure', 'Company growth', 'Active trading'],
];

const RISKS = [
  ['Sharp reversals', 'Gold fell about 26% from its 2026 peak. Always set a stop-loss.'],
  ['News shocks', 'Fed decisions or world events can move gold in minutes. Keep position sizes small.'],
  ['Leverage risk', 'Use lower leverage while you learn.'],
  ['No AI is perfect', 'Past results don’t guarantee future returns.'],
  [
    'Scams',
    <>
      Avoid “gold bots” promising guaranteed profit. Learn to spot fakes in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const FAQ = [
  [
    'Is AI gold trading profitable?',
    <p key="a">
      It can be, but it is never guaranteed. AI helps with speed and discipline, yet gold can move sharply against any
      trade. Always use a stop-loss.
    </p>,
  ],
  [
    'Do I own physical gold when I trade with Stakemoor Equity?',
    <p key="a">No. You trade gold price movements through CFDs. You don’t own, store or insure any physical gold.</p>,
  ],
  ['How much do I need to start trading gold?', <p key="a">The minimum deposit on Stakemoor Equity is AU$250.</p>],
  [
    'What is XAU/USD?',
    <p key="a">
      XAU/USD is the price of one ounce of gold in US dollars. It is the main global benchmark for gold.
    </p>,
  ],
  [
    'What is the best time to trade gold in Australia?',
    <p key="a">
      Usually 11pm to 3am AEST, when London and New York overlap and trading volume peaks.
    </p>,
  ],
  [
    'Do I pay tax on gold trading profits in Australia?',
    <p key="a">
      Generally, yes. Gains may be taxed as income or capital gains depending on your situation. Speak with a
      registered tax agent.
    </p>,
  ],
];

export default function AIGoldTrading() {
  return (
    <>
      <Seo
        title="AI Gold Trading in Australia | Trade XAU/USD and XAU/AUD with Stakemoor Equity"
        description="Gold hit record highs in 2026, then fell 26%. Trade gold's big moves with an AI that tracks rates, the US dollar and news 24/5. Start from AU$250. Register free."
      />

      <PageHero
        title="AI Gold Trading in Australia: Trade Gold's Big Moves Smarter"
        lead="Gold has had a wild 2026. It hit a record of around US$5,595 an ounce in January, then dropped about 26% by October. Moves like that bring opportunity and risk in both directions. Stakemoor Equity's AI tracks the forces behind gold, from interest rates to the US dollar to world news, and trades inside the limits you set."
        bullets={[
          'Trade gold in USD (XAU/USD) or AUD (XAU/AUD)',
          'AI can look for setups when prices rise or fall',
          'Start from AU$250, no vault or storage needed',
          'Stop-loss and daily limits on every trade',
        ]}
        chips={[
          ['XAU/USD', '4,152.40', '+0.62%', true],
          ['XAU/AUD', '6,305.20', '+0.55%', true],
          ['XAG/USD', '34.12', '-0.22%', false],
        ]}
        cta="Start Trading Gold with AI"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is AI Gold Trading?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI gold trading uses artificial intelligence to analyse the gold market and place or suggest trades. The AI
            studies gold prices, interest rates, the US dollar, inflation data and news, then spots patterns and
            creates buy or sell signals. You trade price moves without buying or storing physical gold.
          </div>
        </div>
      </section>

      {/* Why gold now — stat cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why Gold Is in the Spotlight</h2>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {WHY.map((w) => (
              <div className="card" key={w.stat}>
                <span className="stat-value" style={{ display: 'block', marginBottom: 6 }}>
                  {w.stat}
                </span>
                <p style={{ marginBottom: 0 }}>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price drivers — fact cards */}
      <section className="section">
        <div className="container">
          <h2>What Moves the Gold Price?</h2>
          <p className="lead">Gold reacts to several forces at once. That is hard for a person to track, but easy for AI:</p>
          <div className="fact-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 22 }}>
            {DRIVERS.map(([d, e]) => (
              <div className="fact-card" key={d}>
                <span className="fact-label">{d}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {e}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the AI trades — flow + live dashboard */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>How Stakemoor Equity’s AI Trades Gold</h2>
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

      {/* Instruments — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Gold Markets You Can Trade</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {INSTRUMENTS.map(([i, m]) => (
              <div className="fact-card" key={i}>
                <span className="fact-label">{i}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {m}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison — table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Ways to Invest in Gold in Australia: Compared</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Physical gold</th>
                  <th>ASX gold ETF</th>
                  <th>Gold mining shares</th>
                  <th>Trading gold with AI (CFD)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, a, b, c, d]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{c}</td>
                    <td>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            There is no single “best” way. Physical gold and ETFs suit long-term holders. Trading gold with AI suits
            people who want to trade price moves actively, and who understand the higher risk that comes with leverage.
          </p>
        </div>
      </section>

      {/* Hours + leverage — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Gold Trading Hours in Australia (AEST)</h2>
          <p className="lead">
            Gold trades almost 24 hours a day, Monday to Friday, much like forex. The most active time is usually 11pm
            to 3am AEST, when the London and New York sessions overlap and big US data is released. Stakemoor Equity’s
            AI keeps watching through these hours while you sleep. (Times shift slightly with daylight saving.)
          </p>
          <h2 style={{ marginTop: 36 }}>Gold Leverage in Australia: ASIC Limits</h2>
          <p className="lead">
            ASIC limits leverage on gold CFDs for retail clients to 20:1. That means a AU$250 deposit can control a
            position worth up to AU$5,000, so gains and losses both grow faster. Retail clients of ASIC-licensed
            brokers also get negative balance protection, so you can’t lose more than the money in your account.
          </p>
        </div>
      </section>

      {/* Risks — full-width rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>Risks of Trading Gold with AI (and How to Manage Them)</h2>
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
        </div>
      </section>

      {/* Legal */}
      <section className="section">
        <div className="container">
          <h2>Is AI Gold Trading Legal in Australia?</h2>
          <p className="lead">
            Yes. Australians can legally trade gold using AI tools. Brokers offering gold CFDs to Australians must hold
            an Australian Financial Services Licence (AFSL) from ASIC. Stakemoor Equity’s trades are placed through
            Vertex Markets, AFSL 412345. You can check any broker’s licence on the ASIC Professional Register.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Start Trading Gold with AI in 3 Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Choose XAU/USD or XAU/AUD, set your limits and let the AI watch the market.</li>
              </ul>
              <p>
                Also explore: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
                <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
                <Link to="/why-invest">Why Invest with Stakemoor Equity</Link>
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <FaqList items={FAQ} />
          <RiskBox>
            Gold CFDs are complex products and come with a high risk of losing money rapidly due to leverage. Most
            retail clients lose money trading CFDs. You could lose some or all of your deposit. Past performance does
            not guarantee future results. Stakemoor Equity does not provide financial or tax advice. Please read our
            Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
