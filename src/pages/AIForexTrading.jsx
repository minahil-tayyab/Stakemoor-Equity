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
    title: 'Runs 24 Hours, 5 Days',
    text: 'AI never needs a break.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L4.5 13.5H11L9.5 22 19 9.5h-6.5z" />
      </svg>
    ),
    title: 'News Moves Prices Fast',
    text: 'RBA, US Fed and jobs data can shift a pair in seconds.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    ),
    title: 'Many Pairs, Many Signals',
    text: 'AI can track dozens of pairs at once.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Small Moves Add Up',
    text: 'AI reacts to price changes too quick for most people to catch.',
  },
];

const STATS = [
  ['US$9.6T', 'Traded every day in forex (2025 BIS Triennial Survey)'],
  ['US$201B', 'Daily turnover in Australia alone (RBA, 2025)'],
  ['41%', 'Of AU turnover is AUD/USD (RBA, 2025)'],
  ['Why it matters', 'That size and speed make forex a natural fit for AI.'],
];

const FLOW = [
  ['Tracks the economic calendar', 'RBA rate decisions, US Fed meetings, CPI and jobs reports.'],
  ['Reads price action', 'Trends, support and resistance levels across every session.'],
  ['Measures market mood', 'News headlines and risk-on or risk-off sentiment.'],
  ['Applies your rules', 'Every trade must pass your stop-loss, take-profit and daily limits.'],
  ['Acts or alerts', 'Trades automatically in Automated mode, or sends a signal in Signal mode.'],
];

const SESSIONS = [
  ['Sydney', '8:00am - 5:00pm', 'Quieter start, AUD and NZD pairs active'],
  ['Tokyo', '10:00am - 7:00pm', 'JPY pairs active, overlaps with Sydney'],
  ['London', '6:00pm - 3:00am', 'Highest volatility of the day'],
  ['New York', '11:00pm - 8:00am', 'Big US data releases, USD pairs move'],
];

const PAIRS = [
  ['AUD/USD', 'Australia’s most traded pair, tied to commodities and RBA policy'],
  ['EUR/USD', 'The world’s most traded pair, deep liquidity'],
  ['USD/JPY', 'Moves on interest rate gaps between the US and Japan'],
  ['GBP/USD', 'Volatile and active during the London session'],
  ['NZD/USD', 'Closely linked to AUD, active in the Sydney session'],
  ['AUD/JPY', 'Popular “risk mood” pair in Asian hours'],
  ['USD/CAD', 'Active in the New York session'],
];

const STRATEGIES = [
  ['Trend following', 'Rides strong moves in one direction', 'Clear, steady trends'],
  ['Breakout', 'Enters when price breaks a key level', 'Session opens, big news'],
  ['Range trading', 'Buys near support, sells near resistance', 'Quiet, sideways markets'],
  ['News / event trading', 'Reacts to data like CPI or rate decisions', 'High-impact news days'],
  ['Carry analysis', 'Weighs interest rate differences between currencies', 'Longer-term positions'],
];

const LEVERAGE = [
  ['Major currency pairs', '30:1'],
  ['Minor pairs, gold, major indices', '20:1'],
  ['Other commodities, minor indices', '10:1'],
  ['Shares', '5:1'],
  ['Crypto', '2:1'],
];

const RISKS = [
  ['Leverage risk', 'Use low leverage, especially when starting out.'],
  ['News spikes', 'Prices can jump on surprise data. Set a stop-loss on every trade.'],
  ['Weekend gaps', 'Prices can open far from Friday’s close. Consider closing trades before the weekend.'],
  ['No AI is perfect', 'Past results don’t guarantee future returns.'],
  [
    'Scams',
    <>
      Avoid any “forex robot” that promises fixed or guaranteed profits. Learn how to spot fakes in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const FAQ = [
  [
    'Does AI forex trading work?',
    <p key="a">
      AI can analyse more data, faster, and trade without emotion. That helps with discipline, but it can’t predict
      every move. Losses still happen.
    </p>,
  ],
  [
    'What is the best time to trade forex in Australia?',
    <p key="a">
      The London and New York overlap, roughly 11pm to 3am AEST, is usually the busiest. Stakemoor Equity’s AI can
      trade during these hours while you sleep.
    </p>,
  ],
  [
    'How much do I need to start forex trading with Stakemoor Equity?',
    <p key="a">The minimum deposit is AU$250.</p>,
  ],
  [
    'What leverage can I use in Australia?',
    <p key="a">
      ASIC limits retail leverage to 30:1 on major currency pairs and 20:1 on minor pairs.
    </p>,
  ],
  [
    'Is a forex trading bot the same as AI trading?',
    <p key="a">
      Not quite. Many bots follow fixed rules. AI trading uses machine learning to adapt as market conditions change.
    </p>,
  ],
  [
    'Do I pay tax on forex profits in Australia?',
    <p key="a">
      Generally, yes. Forex gains may be taxed as income or capital gains depending on your situation. Speak with a
      registered tax agent.
    </p>,
  ],
];

export default function AIForexTrading() {
  return (
    <>
      <Seo
        title="AI Forex Trading in Australia | Trade AUD/USD 24/5 with Stakemoor Equity"
        description="Trade AUD/USD, EUR/USD and more with an AI that watches every forex session, even while you sleep. Built-in risk limits and a low AU$250 start. Register free."
      />

      <PageHero
        title="AI Forex Trading in Australia: Trade Currencies Smarter, Day and Night"
        lead="The biggest forex moves often happen while Australia sleeps, when London and New York are open. Stakemoor Equity's AI watches every session, reads economic news in real time and trades currency pairs inside the limits you set. You wake up to results, not missed chances."
        bullets={[
          'AUD/USD, EUR/USD, USD/JPY and more',
          'Covers the London and New York sessions overnight',
          'Start from AU$250',
          'Stop-loss and daily limits on every trade',
        ]}
        chips={[
          ['AUD/USD', '0.6582', '+0.12%', true],
          ['EUR/USD', '1.0843', '-0.08%', false],
          ['USD/JPY', '155.82', '-0.24%', false],
        ]}
        cta="Start Trading Forex with AI"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is AI Forex Trading?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI forex trading uses artificial intelligence to analyse currency markets and place or suggest trades. The
            AI studies price charts, interest rates, economic data and news, then spots patterns in pairs like AUD/USD.
            It can trade automatically or send you signals to approve.
          </div>
        </div>
      </section>

      {/* Why forex + AI — stats and icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why the Forex Market Suits AI</h2>
          <p className="lead">
            Forex is the largest financial market in the world, with about US$9.6 trillion traded every day, according
            to the 2025 BIS Triennial Survey. In Australia alone, daily turnover hit US$201 billion, and AUD/USD made
            up 41% of it (RBA, 2025).
          </p>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {STATS.map(([v, l]) => (
              <div className="fact-card" key={l}>
                <span className="fact-label">{v}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {l}
                </span>
              </div>
            ))}
          </div>
          <div className="grid-4" style={{ marginTop: 26 }}>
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
              <h2>How Stakemoor Equity’s AI Trades Forex</h2>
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

      {/* AU market hours — fact cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Forex Market Hours in Australia (AEST)</h2>
          <p className="lead">
            The forex market opens at about 8am AEST Monday and closes at about 8am AEST Saturday. Here is when each
            session runs:
          </p>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {SESSIONS.map(([s, h, w]) => (
              <div className="fact-card" key={s}>
                <span className="fact-label">{s}</span>
                <span className="fact-value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}>
                  {h}
                </span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{w}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            The busiest window is 11pm to 3am AEST, when London and New York overlap. That is exactly when most
            Australians are asleep, and when Stakemoor Equity’s AI keeps working. (Times shift slightly with daylight
            saving.)
          </p>
        </div>
      </section>

      {/* Pairs — full-width rows */}
      <section className="section">
        <div className="container">
          <h2>Currency Pairs You Can Trade</h2>
          <div style={{ marginTop: 22 }}>
            {PAIRS.map(([p, w]) => (
              <div className="protect-row" key={p}>
                <span className="pair-tile">{p}</span>
                <div>
                  <b>{p}</b>
                  <span>{w}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategies — rows with best-for notes */}
      <section className="section section-alt">
        <div className="container">
          <h2>Forex Strategies the AI Uses</h2>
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

      {/* ASIC leverage — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Forex Leverage in Australia: ASIC Limits Explained</h2>
          <p className="lead">
            Leverage lets you control a bigger trade with a smaller deposit. It can grow profits, but it grows losses
            just as fast. To protect retail traders, ASIC caps leverage on CFDs:
          </p>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {LEVERAGE.slice(0, 4).map(([a, l]) => (
              <div className="fact-card" key={a}>
                <span className="fact-label">{a}</span>
                <span className="fact-value">{l}</span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">{LEVERAGE[4][0]}</span>
              <span className="fact-value">{LEVERAGE[4][1]}</span>
            </div>
          </div>
          <p style={{ marginTop: 18 }}>
            Retail clients of ASIC-licensed brokers also get negative balance protection, so you can’t lose more than
            the money in your account. ASIC research shows most retail CFD clients lose money, which is why Stakemoor
            Equity’s AI always works within strict risk limits.
          </p>
        </div>
      </section>

      {/* Risks — full-width rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>Risks of Trading Forex with AI (and How to Manage Them)</h2>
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
          <h2>Is AI Forex Trading Legal in Australia?</h2>
          <p className="lead">
            Yes. Australians can legally trade forex with AI tools. Forex brokers offering CFDs to Australians must
            hold an Australian Financial Services Licence (AFSL) from ASIC. Stakemoor Equity’s trades are placed
            through Vertex Markets, AFSL 412345. Always check a broker’s licence on the ASIC Professional Register
            before you deposit.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Start Trading Forex with AI in 3 Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Choose your pairs, set your limits and let the AI watch the markets for you.</li>
              </ul>
              <p>
                Also explore: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
                <Link to="/ai-gold-trading">AI Gold Trading</Link> |{' '}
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
            Forex and CFDs are complex products and come with a high risk of losing money rapidly due to leverage.
            Most retail clients lose money trading CFDs. You could lose some or all of your deposit. Past performance
            does not guarantee future results. Stakemoor Equity does not provide financial or tax advice. Please read
            our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
