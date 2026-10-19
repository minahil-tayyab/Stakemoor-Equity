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
    title: 'Runs 24 Hours, 5 Days a Week',
    text: 'The AI never needs to pause.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L4.5 13.5H11L9.5 22 19 9.5h-6.5z" />
      </svg>
    ),
    title: 'News Can Shift Prices Quickly',
    text: 'RBA and US Fed decisions, along with jobs data, can move a pair within seconds.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    ),
    title: 'Dozens of Pairs, Plenty of Signals',
    text: 'The AI can follow dozens of pairs simultaneously.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Little Moves Add Up Over Time',
    text: 'The AI responds to price shifts that are too fast for most people to notice.',
  },
];

const STATS = [
  ['US$9.6T', 'Daily forex trading volume (2025 BIS Triennial Survey)'],
  ['US$201B', 'Daily turnover within Australia (RBA, 2025)'],
  ['41%', 'Share of Australian turnover in AUD/USD (RBA, 2025)'],
  ['Why this matters', 'Scale and speed like this make forex a natural home for AI.'],
];

const FLOW = [
  ['Monitors the economic calendar', 'RBA rate calls, US Fed meetings, CPI figures and jobs reports.'],
  ['Studies price action', 'Trends along with support and resistance levels in every session.'],
  ['Assesses market mood', 'Headlines and whether sentiment is risk-on or risk-off.'],
  ['Honours your rules', 'Each trade has to clear your stop-loss, take-profit and daily limits.'],
  ['Acts or notifies you', 'Executes automatically in Automated mode, or issues a signal in Signal mode.'],
];

const SESSIONS = [
  ['Sydney', '8:00am - 5:00pm', 'A calm start, with AUD and NZD pairs trading'],
  ['Tokyo', '10:00am - 7:00pm', 'JPY pairs are active and the session overlaps Sydney'],
  ['London', '6:00pm - 3:00am', 'The most volatile part of the day'],
  ['New York', '11:00pm - 8:00am', 'Major US data lands, and USD pairs react'],
];

const PAIRS = [
  ['AUD/USD', 'The most traded Australian pair, shaped by commodities and RBA policy'],
  ['EUR/USD', 'The most heavily traded pair globally, with deep liquidity'],
  ['USD/JPY', 'Driven by interest rate differences between the US and Japan'],
  ['GBP/USD', 'Lively and very active through the London session'],
  ['NZD/USD', 'Tied closely to AUD and busy during the Sydney session'],
  ['AUD/JPY', 'A favoured “risk mood” pair during Asian hours'],
  ['USD/CAD', 'Busy during the New York session'],
];

const STRATEGIES = [
  ['Following trends', 'Rides powerful moves in a single direction', 'Steady, clearly defined trends'],
  ['Breakouts', 'Opens a position as price clears a key level', 'At session opens or on major news'],
  ['Trading ranges', 'Purchases near support and sells near resistance', 'Calm, sideways conditions'],
  ['Trading news and events', 'Responds to releases such as CPI or rate decisions', 'Days with high-impact news'],
  ['Interest rate carry analysis', 'Considers the interest rate gap between currencies', 'Positions held for longer'],
];

const LEVERAGE = [
  ['Leading currency pairs', '30:1'],
  ['Minor pairs, gold and major indices', '20:1'],
  ['Other commodities and minor indices', '10:1'],
  ['Shares', '5:1'],
  ['Crypto', '2:1'],
];

const RISKS = [
  ['The risk of leverage', 'Keep leverage low, particularly in the beginning.'],
  ['Sudden news spikes', 'Surprise data can send prices jumping. Put a stop-loss on every trade.'],
  ['Gaps over the weekend', 'Markets can reopen well away from Friday’s closing level. Think about closing positions before the weekend.'],
  ['No AI is flawless', 'Previous results are no promise of future returns.'],
  [
    'Fraudulent schemes',
    <>
      Steer clear of any “forex robot” offering fixed or guaranteed profits. Find out how to recognise fakes in our{' '}
      <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const FAQ = [
  [
    'Does AI forex trading actually work?',
    <p key="a">
      AI can examine more data, more quickly, and trade without emotion. That supports discipline, though it cannot
      foresee every move. Losses still occur.
    </p>,
  ],
  [
    'When is the best time for Australians to trade forex?',
    <p key="a">
      The overlap between London and New York, roughly 11pm to 3am AEST, tends to be the busiest period. Stakemoor
      Equity’s AI can trade through these hours while you sleep.
    </p>,
  ],
  [
    'What is the minimum needed to start forex trading with Stakemoor Equity?',
    <p key="a">You need a minimum deposit of AU$250.</p>,
  ],
  [
    'Which leverage is available to me in Australia?',
    <p key="a">
      For retail traders, ASIC caps leverage at 30:1 on major currency pairs and 20:1 on minor pairs.
    </p>,
  ],
  [
    'Are forex trading bots the same thing as AI trading?',
    <p key="a">
      Not exactly. A lot of bots stick to fixed rules, whereas AI trading applies machine learning to adjust when
      market conditions shift.
    </p>,
  ],
  [
    'Are forex profits taxed in Australia?',
    <p key="a">
      In most cases, yes. Depending on your circumstances, forex gains may be taxed as income or as capital gains.
      Talk to a registered tax agent.
    </p>,
  ],
];

export default function AIForexTrading() {
  return (
    <>
      <Seo
        title="AI Forex Trading in Australia | Trade AUD/USD 24/5 with Stakemoor Equity"
        description="Trade AUD/USD, EUR/USD and more with an AI that watches every forex session while you sleep. Built-in risk limits and a low AU$250 start."
      />

      <PageHero
        title="AI Forex Trading in Australia: Smarter Currency Trading, Day and Night"
        lead="Some of the largest forex moves take place while Australia is asleep and London and New York are trading. Stakemoor Equity's AI monitors each session, follows economic news as it happens and trades currency pairs within the limits you choose. You wake up to results rather than opportunities you missed."
        bullets={[
          'AUD/USD, EUR/USD, USD/JPY and others',
          'Follows the London and New York sessions overnight',
          'Begin from AU$250',
          'A stop-loss and daily limits on every trade',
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
          <h2>AI Forex Trading Explained</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI forex trading applies artificial intelligence to study currency markets and either place trades or
            suggest them. The AI examines price charts, interest rates, economic data and news, then detects patterns
            in pairs such as AUD/USD. It can act automatically or send you signals for approval.
          </div>
        </div>
      </section>

      {/* Why forex + AI - stats and icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why Forex Is a Natural Fit for AI</h2>
          <p className="lead">
            Forex is the biggest financial market globally, with roughly US$9.6 trillion changing hands daily,
            according to the 2025 BIS Triennial Survey. Within Australia, daily turnover reached US$201 billion, and
            AUD/USD accounted for 41% of that total (RBA, 2025).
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

      {/* How the AI trades - flow + live dashboard */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>The Way Stakemoor Equity’s AI Trades Forex</h2>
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

      {/* AU market hours - fact cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Australian Forex Market Hours (AEST)</h2>
          <p className="lead">
            Forex trading begins around 8am AEST on Monday and wraps up around 8am AEST on Saturday. Below is the
            schedule for each session:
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
            The busiest window is 11pm to 3am AEST, when London and New York overlap. That is precisely when most
            Australians are asleep, and when Stakemoor Equity’s AI carries on working. (Times shift slightly with
            daylight saving.)
          </p>
        </div>
      </section>

      {/* Pairs - full-width rows */}
      <section className="section">
        <div className="container">
          <h2>Currency Pairs Available to Trade</h2>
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

      {/* Strategies - rows with best-for notes */}
      <section className="section section-alt">
        <div className="container">
          <h2>Strategies the AI Applies to Forex</h2>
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

      {/* ASIC leverage - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Leverage on Forex in Australia: Understanding ASIC Limits</h2>
          <p className="lead">
            Leverage allows you to control a larger trade with a smaller deposit. It can amplify gains, yet it
            magnifies losses just as quickly. To safeguard retail traders, ASIC sets leverage caps on CFDs:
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
            Retail clients of ASIC-licensed brokers also receive negative balance protection, meaning you cannot lose
            more than the funds in your account. ASIC research indicates that most retail CFD clients lose money, which is
            why Stakemoor Equity’s AI operates within firm risk limits at all times.
          </p>
        </div>
      </section>

      {/* Risks - full-width rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>Forex AI Trading Risks (and How to Handle Them)</h2>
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
          <h2>Is It Legal to Trade Forex with AI in Australia?</h2>
          <p className="lead">
            Yes. Australians are free to trade forex using AI tools. Brokers that offer CFDs to Australian clients
            need an Australian Financial Services Licence (AFSL) from ASIC. Stakemoor Equity’s trades go through Vertex
            Markets, AFSL 412345. Before depositing, always confirm a broker’s licence on the ASIC Professional
            Register.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Begin Trading Forex with AI in 3 Steps</h2>
              <ul className="check-list">
                <li>Sign up free in 2 minutes.</li>
                <li>Add funds from AU$250.</li>
                <li>Select your pairs, define your limits and let the AI monitor the markets on your behalf.</li>
              </ul>
              <p>
                You can also look at: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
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
          <h2>Common Questions About AI Forex Trading</h2>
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
