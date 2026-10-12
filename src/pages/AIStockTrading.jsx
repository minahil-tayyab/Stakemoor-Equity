import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import LiveDashboard from '../components/LiveDashboard';

const PROOF = [
  ['7.7M', 'About 7.7 million Australians (38%) invest in ASX shares (ASX Australian Investor Study)'],
  ['85%', 'Of ASX share trading volume is algorithmic (ASIC estimate, 2025)'],
  ['62%', 'Of retail investors have used AI tools for investment decisions (Investing.com survey, April 2026)'],
];

const HOURS = [
  ['ASX', '10:00am - 4:00pm', 'Pre-open from 7:00am, closing auction ~4:10pm'],
  ['US (NYSE / Nasdaq)', '~11:30pm - 6:00am or 12:30am - 7:00am', 'Shifts with US and Australian daylight saving'],
];

const FLOW = [
  ['Tracks earnings', 'Results, guidance and surprises during reporting season.'],
  ['Reads the chart', 'Trends, breakouts, support and resistance levels.'],
  ['Watches sectors', 'Spots money moving between sectors like mining, banks and tech.'],
  ['Reads the news', 'Company announcements, rate decisions and market mood.'],
  ['Applies your rules', 'Every trade must pass your stop-loss, take-profit and daily limits.'],
];

const SHARES = [
  ['ASX', 'BHP, CBA, CSL, Woolworths', 'Big, liquid Australian companies'],
  ['US tech', 'Apple, NVIDIA, Microsoft, Tesla', 'High volume and big news-driven moves'],
  ['Indices', 'ASX 200, S&P 500, Nasdaq 100', 'Trade the whole market in one position'],
  ['Other ASX shares', 'Rio Tinto, NAB, Telstra', 'More large, liquid Australian companies'],
];

const COMPARE = [
  ['Own the shares?', 'Yes', 'Yes (units in a fund)', 'No'],
  ['Dividends', 'Yes', 'Yes', 'Cash adjustment only'],
  ['Voting rights', 'Yes', 'No', 'No'],
  ['Profit if price falls?', 'No', 'No', 'Possible'],
  ['Leverage', 'No', 'No', 'Yes, up to 5:1 (higher risk)'],
  ['Best for', 'Long-term investing', 'Simple, diversified investing', 'Active, short-term trading'],
];

const RISKS = [
  ['Earnings surprises', 'A share can gap 10% or more overnight. Use a stop-loss and smaller positions around reporting dates.'],
  ['Overnight gaps', 'Prices can open far from the last close. Consider your exposure before the close.'],
  ['Concentration risk', 'Don’t put everything in one stock or sector.'],
  ['No AI is perfect', 'Past results don’t guarantee future returns.'],
  [
    'Scams',
    <>
      Be wary of “AI stock pick” groups on WhatsApp or Telegram. ASIC warned in 2026 about pump-and-dump schemes. Learn
      more in our <Link to="/review">Stakemoor Equity Review</Link>.
    </>,
  ],
];

const FAQ = [
  [
    'Can AI predict stock prices?',
    <p key="a">
      No AI can predict prices perfectly. It can analyse far more data than a person and spot patterns faster, which
      helps with discipline and timing, but losses still happen.
    </p>,
  ],
  [
    'Can I trade US stocks from Australia with Stakemoor Equity?',
    <p key="a">
      Yes. You can trade popular US shares like Apple and NVIDIA, and the AI can trade them overnight Australian time.
    </p>,
  ],
  [
    'Do I get dividends?',
    <p key="a">
      If you trade share CFDs, you don’t own the shares, so you don’t receive dividends directly. Positions may get a
      cash dividend adjustment.
    </p>,
  ],
  ['How much do I need to start?', <p key="a">The minimum deposit on Stakemoor Equity is AU$250.</p>],
  [
    'Is AI stock trading good for beginners?',
    <p key="a">
      It can be, if you start small, use Signal mode to approve trades and always set a stop-loss.
    </p>,
  ],
  [
    'Do I pay tax on share trading profits in Australia?',
    <p key="a">
      Generally, yes. Profits may be taxed as income or capital gains depending on your situation. Speak with a
      registered tax agent.
    </p>,
  ],
];

export default function AIStockTrading() {
  return (
    <>
      <Seo
        title="AI Stock Trading in Australia | Trade ASX and US Shares with Stakemoor Equity"
        description="Trade ASX and US shares like BHP, CBA, Apple and NVIDIA with AI that tracks earnings, news and price trends. Built-in risk limits and a low AU$250 start. Register free."
      />

      <PageHero
        title="AI Stock Trading: Trade ASX and US Shares Smarter"
        lead="Thousands of listed companies, four earnings seasons a year and news that moves prices in seconds. Keeping up by hand is close to impossible. Stakemoor Equity's AI scans ASX and US shares for you, flags clear setups and trades inside the limits you set, including on Wall Street while Australia sleeps."
        bullets={[
          'ASX blue chips and top US tech stocks',
          'AI that reads earnings, news and charts',
          'Start from AU$250',
          'Stop-loss and daily limits on every trade',
        ]}
        chips={[
          ['ASX 200', '8,512.30', '+0.33%', true],
          ['S&P 500', '5,982.10', '+0.51%', true],
          ['AAPL', '231.40', '+0.44%', true],
        ]}
        cta="Start Trading Shares with AI"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is AI Stock Trading?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI stock trading uses artificial intelligence to analyse share markets and place or suggest trades. The AI
            studies price charts, company earnings, economic data and news sentiment, then spots patterns and creates
            buy or sell signals. It can trade automatically within your rules or send you signals to approve.
          </div>
        </div>
      </section>

      {/* Market proof — stat cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Why Investors Are Turning to AI for Shares</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {PROOF.map(([v, l]) => (
              <div className="card" key={v}>
                <span className="stat-value" style={{ display: 'block', marginBottom: 6 }}>
                  {v}
                </span>
                <p style={{ marginBottom: 0 }}>{l}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            Big institutions have used algorithms for years. AI now gives everyday Australians access to the same kind
            of fast, data-driven analysis.
          </p>
        </div>
      </section>

      {/* Hours — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Share Market Hours in Australian Time</h2>
          <div className="grid-2" style={{ marginTop: 22 }}>
            {HOURS.map(([m, h, n]) => (
              <div className="fact-card" key={m}>
                <span className="fact-label">{m}</span>
                <span className="fact-value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}>
                  {h}
                </span>
                <p style={{ fontSize: 13.5, marginBottom: 0, marginTop: 6 }}>{n}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            The US market opens while most Australians are asleep. Stakemoor Equity’s AI can watch and trade US shares
            overnight, inside your limits.
          </p>
        </div>
      </section>

      {/* How the AI trades — flow + live dashboard */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>How Stakemoor Equity’s AI Trades Shares</h2>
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

      {/* Popular shares — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Popular Shares You Can Trade</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {SHARES.map(([m, ex, w]) => (
              <div className="fact-card" key={m}>
                <span className="fact-label">{m}</span>
                <span className="fact-value">{ex}</span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{w}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison — table */}
      <section className="section section-alt">
        <div className="container">
          <h2>Buying Shares vs Trading Shares with AI</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Buying shares (broker / CHESS)</th>
                  <th>Share ETF</th>
                  <th>Trading shares with AI (CFD)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([row, a, b, c]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            There is no single best option. If you want to own companies for the long term, buying shares or ETFs may
            suit you better. Trading with AI suits people who want to act on shorter price moves and accept higher
            risk.
          </p>
        </div>
      </section>

      {/* Leverage */}
      <section className="section">
        <div className="container">
          <h2>Share Leverage in Australia: ASIC Limits</h2>
          <p className="lead">
            ASIC caps leverage on share CFDs for retail clients at 5:1, and at 20:1 on major indices like the ASX 200.
            Retail clients of ASIC-licensed brokers also get negative balance protection, so you can’t lose more than
            the money in your account. Trades are placed through Vertex Markets, AFSL 412345.
          </p>
        </div>
      </section>

      {/* Risks — full-width rows */}
      <section className="section section-alt">
        <div className="container">
          <h2>Risks of Trading Shares with AI (and How to Manage Them)</h2>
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
          <h2>Is AI Stock Trading Legal in Australia?</h2>
          <p className="lead">
            Yes. Using AI tools to trade shares is legal in Australia. Brokers offering share CFDs to Australians must
            hold an AFSL from ASIC. You can check any broker’s licence on the ASIC Professional Register before you
            deposit.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Start Trading Shares with AI in 3 Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Pick your shares, set your limits and let the AI watch the market.</li>
              </ul>
              <p>
                Also explore: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
                <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
                <Link to="/ai-gold-trading">AI Gold Trading</Link>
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
            Share CFDs are complex products and come with a high risk of losing money rapidly due to leverage. Most
            retail clients lose money trading CFDs. You do not own the underlying shares. You could lose some or all of
            your deposit. Past performance does not guarantee future results. Stakemoor Equity does not provide
            financial or tax advice. Please read our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
