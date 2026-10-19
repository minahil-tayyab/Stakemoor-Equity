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
    text: 'The record gold price in January 2026, before a steep correction of roughly 26% by October. Swings like this create chances to trade.',
  },
  {
    stat: '289t',
    text: 'In Q2 2026, central banks purchased 289 tonnes of gold, 62% more than a year before (World Gold Council).',
  },
  {
    stat: 'A safe haven',
    text: 'During market turmoil, inflation or conflict, investors frequently turn to gold.',
  },
  {
    stat: '293t',
    text: 'In 2025, Australia ranked as the world’s third-largest gold producer and holds the largest known gold reserves.',
  },
];

const DRIVERS = [
  ['Interest rates in the US', 'When rates rise, gold often comes under pressure; cuts can give it a lift'],
  ['The US dollar', 'A firmer USD tends to pull gold prices lower'],
  ['Rising inflation', 'Strong inflation usually supports demand for gold'],
  ['Global political risk', 'Conflict and crises frequently drive investors to gold'],
  ['Purchases by central banks', 'Big buying programmes underpin demand over the long term'],
  ['AUD/USD (for Australian investors)', 'A softer AUD can lift the gold price when measured in AUD'],
];

const FLOW = [
  ['Follows key data', 'US Fed decisions, inflation figures, employment data and the US dollar index.'],
  ['Studies the chart', 'Trends, support and resistance, plus momentum across multiple timeframes.'],
  ['Keeps an eye on the news', 'Global events and the market mood (risk-on or risk-off).'],
  ['Honours your rules', 'Each trade has to satisfy your stop-loss, take-profit and daily limits.'],
  ['Acts or notifies', 'Executes automatically in Automated mode, or sends a signal in Signal mode.'],
];

const INSTRUMENTS = [
  ['XAU/USD', 'Gold quoted in US dollars, the global reference price'],
  ['XAU/AUD', 'Gold quoted in Australian dollars'],
  ['XAG/USD (Silver)', 'The more volatile “little brother” of gold'],
  ['XPT/USD (Platinum)', 'A scarcer precious metal driven by industrial demand'],
];

const COMPARE = [
  ['Do you own real gold?', 'Yes', 'Only indirectly', 'No', 'No'],
  ['Is storage needed?', 'Yes', 'No', 'No', 'No'],
  ['Can you profit if the price falls?', 'No', 'No', 'No', 'A possibility'],
  ['Market hours', 'Dealer opening hours', 'ASX trading hours', 'ASX trading hours', 'Nearly 24/5'],
  ['Use of leverage', 'No', 'No', 'No', 'Yes (with higher risk)'],
  ['Suited to', 'Holding for the long term', 'Straightforward exposure', 'Growth of mining companies', 'Trading actively'],
];

const RISKS = [
  ['Sudden reversals', 'Gold dropped roughly 26% from its 2026 high. Always use a stop-loss.'],
  ['Shocks from news', 'Fed decisions or global events can shift gold within minutes. Keep positions modest.'],
  ['The risk of leverage', 'Keep leverage lower while you are learning.'],
  ['No AI is flawless', 'Previous results are no promise of future returns.'],
  [
    'Fraudulent schemes',
    <>
      Steer clear of “gold bots” that promise guaranteed profit. Find out how to spot fakes in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const FAQ = [
  [
    'Can AI gold trading be profitable?',
    <p key="a">
      It can be, though it is never guaranteed. AI brings speed and discipline, but gold may move sharply against any
      trade. Always set a stop-loss.
    </p>,
  ],
  [
    'Will I own physical gold if I trade with Stakemoor Equity?',
    <p key="a">No. With CFDs, you trade the price movements of gold. You do not own, store or insure any physical metal.</p>,
  ],
  ['What amount is needed to begin trading gold?', <p key="a">Stakemoor Equity requires a minimum deposit of AU$250.</p>],
  [
    'What does XAU/USD mean?',
    <p key="a">
      XAU/USD represents the price of one ounce of gold in US dollars. It serves as the main global benchmark for gold.
    </p>,
  ],
  [
    'When is the best time for Australians to trade gold?',
    <p key="a">
      Typically 11pm to 3am AEST, when London and New York overlap and trading volume reaches its peak.
    </p>,
  ],
  [
    'Are gold trading profits taxed in Australia?',
    <p key="a">
      Usually, yes. Depending on your circumstances, gains may be taxed as income or capital gains. Speak with a
      registered tax agent.
    </p>,
  ],
];

export default function AIGoldTrading() {
  return (
    <>
      <Seo
        title="AI Gold Trading in Australia | Trade XAU/USD and XAU/AUD with Stakemoor Equity"
        description="Gold hit record highs in 2026, then fell 26%. Trade gold's big moves with an AI that tracks rates, the US dollar and news 24/5 from AU$250."
      />

      <PageHero
        title="AI Gold Trading in Australia: Smarter Trading for Gold's Big Swings"
        lead="Gold has had a dramatic 2026. It reached a record of roughly US$5,595 an ounce in January, then fell about 26% by October. Swings of that size bring both opportunity and risk. Stakemoor Equity's AI follows the forces driving gold, from interest rates and the US dollar to global news, and trades within the limits you choose."
        bullets={[
          'Gold available in USD (XAU/USD) or AUD (XAU/AUD)',
          'AI hunts for setups whether prices rise or fall',
          'Begin from AU$250, with no vault or storage',
          'Every trade carries a stop-loss and daily limits',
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
          <h2>AI Gold Trading Explained</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI gold trading applies artificial intelligence to study the gold market and either place trades or
            suggest them. The AI examines gold prices, interest rates, the US dollar, inflation data and news, then
            detects patterns and generates buy or sell signals. You trade price movements without buying or storing
            physical gold.
          </div>
        </div>
      </section>

      {/* Why gold now - stat cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why Gold Is Drawing Attention</h2>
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

      {/* Price drivers - fact cards */}
      <section className="section">
        <div className="container">
          <h2>What Drives the Gold Price?</h2>
          <p className="lead">Gold responds to several forces at the same time. Tracking them is difficult for a person, yet straightforward for AI:</p>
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

      {/* How the AI trades - flow + live dashboard */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>The Way Stakemoor Equity’s AI Trades Gold</h2>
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

      {/* Instruments - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Gold Markets Available to Trade</h2>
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

      {/* Comparison - table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Comparing Ways to Invest in Gold in Australia</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Physical gold</th>
                  <th>ASX gold ETF</th>
                  <th>Gold mining shares</th>
                  <th>AI gold trading (CFD)</th>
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
            No single approach is “best”. Physical gold and ETFs work well for long-term holders. AI gold trading
            suits those who want to trade price moves actively and who understand the added risk that leverage brings.
          </p>
        </div>
      </section>

      {/* Hours + leverage - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Australian Gold Trading Hours (AEST)</h2>
          <p className="lead">
            Much like forex, gold trades for nearly 24 hours a day from Monday to Friday. Activity usually peaks
            between 11pm and 3am AEST, when the London and New York sessions overlap and major US data comes out.
            Stakemoor Equity’s AI continues watching through these hours while you sleep. (Times shift slightly with
            daylight saving.)
          </p>
          <h2 style={{ marginTop: 36 }}>Leverage on Gold in Australia: ASIC Limits</h2>
          <p className="lead">
            For retail clients, ASIC caps leverage on gold CFDs at 20:1. That means a AU$250 deposit could control a
            position worth as much as AU$5,000, so both gains and losses accelerate. Retail clients of ASIC-licensed
            brokers also benefit from negative balance protection, so your losses cannot exceed the funds in your
            account.
          </p>
        </div>
      </section>

      {/* Risks - full-width rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>Gold AI Trading Risks (and How to Handle Them)</h2>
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
          <h2>Is It Legal to Trade Gold with AI in Australia?</h2>
          <p className="lead">
            Yes. Australians are allowed to trade gold using AI tools. Brokers that offer gold CFDs to Australian
            clients must hold an Australian Financial Services Licence (AFSL) from ASIC. Stakemoor Equity’s trades go
            through Vertex Markets, AFSL 412345. You can confirm any broker’s licence on the ASIC Professional Register.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Begin Trading Gold with AI in 3 Steps</h2>
              <ul className="check-list">
                <li>Sign up free in 2 minutes.</li>
                <li>Add funds from AU$250.</li>
                <li>Select XAU/USD or XAU/AUD, define your limits and let the AI monitor the market.</li>
              </ul>
              <p>
                You might also like: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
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
          <h2>Common Questions About AI Gold Trading</h2>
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
