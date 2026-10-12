import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const READ_FIELDS = [
  ['Direction', 'Buy means the AI expects the price to rise. Sell means it expects a fall.'],
  ['Entry', 'The price level where the trade should open.'],
  ['Stop-loss', 'Where the trade closes to cap your loss if the idea is wrong.'],
  ['Take-profit', 'Where the trade closes to lock in gains if the idea is right.'],
  ['Risk / reward', '1:2 means you risk AU$10 to aim for AU$20.'],
  ['Confidence and reason', 'How strong the setup looks and why. No black box.'],
];

const INPUTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Technical analysis',
    text: 'Trends, support and resistance, momentum and volume.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
    title: 'Economic calendar',
    text: 'RBA and US Fed decisions, inflation and jobs data.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H8l-4 4z" />
        <path d="M8 8h8M8 11h5" />
      </svg>
    ),
    title: 'Market sentiment',
    text: 'News headlines and risk-on or risk-off mood.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h10M4 12h7" />
        <circle cx="17" cy="9" r="2.4" />
        <circle cx="14" cy="15" r="2.4" />
        <path d="M15 17.4H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v3" />
      </svg>
    ),
    title: 'Volatility filter',
    text: 'Skips setups when markets are too wild or too thin.',
  },
];

const SIGNAL_TYPES = [
  ['Buy / Sell signal', 'A new trade idea with entry, stop-loss and take-profit'],
  ['Breakout alert', 'Price has broken a key level'],
  ['Trend alert', 'A new trend may be forming'],
  ['Exit alert', 'The AI suggests closing or adjusting an open trade'],
  ['Risk alert', 'Big news or high volatility is coming up'],
];

const ACT = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Signal Mode: You Decide',
    text: 'Review each signal and place it with one click, change the size, or skip it.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a9 9 0 0 1 9 9M12 3a9 9 0 0 0-9 9" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
    title: 'Automated Mode: The AI Acts',
    text: (
      <>
        Let the AI place signals automatically within your risk rules. See our{' '}
        <Link to="/automated-trading">Automated Trading</Link> page.
      </>
    ),
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M12 7v5" />
        <circle cx="12" cy="15.5" r="0.5" />
      </svg>
    ),
    title: 'Instant Alerts',
    text: 'Get notified by email, SMS or browser push the moment a new signal appears.',
  },
];

const VS_GROUPS = [
  ['Where delivered', 'Public or private chat groups', 'Your secure, private dashboard'],
  ['Who is behind them', 'Often anonymous “star traders”', 'A named company ABN 51 234 567 890 with a licensed broker partner'],
  ['Risk controls', 'Rarely included', 'Stop-loss and take-profit on every signal'],
  ['Track record', 'Screenshots, easy to fake', 'Full trade log in your account'],
  ['Pressure to deposit', 'Common', 'Never'],
];

const RED_FLAGS = [
  'Promises of guaranteed or “90% win rate” profits',
  'Invites to WhatsApp or Telegram from strangers or “celebrities”',
  'Pressure to act fast or pay a fee to withdraw',
  'No company name, no licence and no address',
];

const TIPS = [
  ['Never skip the stop-loss', 'It is your safety net.'],
  ['Risk a small share per trade', 'Such as 1-2% of your balance.'],
  ['Don’t chase late signals', 'If the price has moved far past entry, let it go.'],
  ['Stick to markets you understand', 'Turn off the rest in settings.'],
  ['Review weekly, not every hour', 'A steady plan beats constant checking.'],
];

const FAQ = [
  [
    'Do AI trading signals really work?',
    <p key="a">
      They can help you find clearer setups faster, but none are right every time. They work best with a stop-loss,
      small position sizes and a steady plan.
    </p>,
  ],
  [
    'Are Stakemoor Equity signals free?',
    <p key="a">
      Signals are included with your Stakemoor Equity account. Registration is free, and the minimum deposit to trade
      is AU$250.
    </p>,
  ],
  [
    'Which markets do you send signals for?',
    <p key="a">
      Crypto (like Bitcoin and Ethereum), forex pairs (like AUD/USD), gold and silver, and major indices.
    </p>,
  ],
  [
    'How many signals will I get?',
    <p key="a">
      It depends on market conditions and the markets you choose. The AI only sends signals when a setup meets its
      rules, so quiet days may have few or none.
    </p>,
  ],
  [
    'Can I get signals without auto-trading?',
    <p key="a">Yes. In Signal mode, you receive every signal and decide whether to place the trade yourself.</p>,
  ],
  [
    'Are Telegram trading signal groups safe?',
    <p key="a">
      Many are not. ASIC has repeatedly warned that scammers use chat app groups to promote fake platforms and
      pump-and-dump schemes. Always check the provider’s company details and licence.
    </p>,
  ],
];

export default function TradingSignals() {
  return (
    <>
      <Seo
        title="AI Trading Signals for Australians | Crypto, Forex and Gold Signals"
        description="Get AI trading signals for crypto, forex and gold with a clear entry, stop-loss and take-profit, delivered to your private dashboard, not a WhatsApp group. Start from AU$250."
      />

      <PageHero
        title="AI Trading Signals: Clear Trade Ideas, Straight to Your Dashboard"
        lead="Most traders don't fail from a lack of ideas. They fail from unclear ideas and no plan for risk. Every Stakemoor Equity signal comes with an entry, a stop-loss, a take-profit and the reason behind it. Signals go straight to your secure dashboard, not a random chat group, and you decide what happens next."
        bullets={[
          'Signals for crypto, forex, gold and indices',
          'Entry, stop-loss and take-profit on every signal',
          'Act in one click, or let the AI trade for you',
          'Start from AU$250',
        ]}
        chips={[
          ['XAU/USD', '4,152.40', '+0.62%', true],
          ['AUD/USD', '0.6582', '+0.12%', true],
          ['BTC/USD', '68,410', '+1.84%', true],
        ]}
        cta="Start Receiving Signals Free"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Are AI Trading Signals?</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI trading signals are trade ideas created by artificial intelligence. The AI analyses prices, chart
            patterns, economic data and market news, then suggests when to buy or sell an asset. A good signal
            includes an entry price, a stop-loss to limit losses and a take-profit target.
          </div>
        </div>
      </section>

      {/* Anatomy — visual signal card */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>Anatomy of a Stakemoor Equity Signal</h2>
              <p className="lead">
                Here is what a signal looks like on your dashboard. (Illustrative example only, not a real trade or
                recommendation.)
              </p>
            </div>
            <div className="signal-card">
              <div className="signal-head">
                <span className="signal-badge">AI SIGNAL · BUY</span>
                <span className="signal-sym">XAU/USD</span>
                <span className="signal-conf">Medium</span>
              </div>
              <div className="signal-grid">
                <div>
                  <span className="signal-label">Entry</span>
                  <b>4,150.00</b>
                </div>
                <div>
                  <span className="signal-label">Stop-loss</span>
                  <b>4,120.00</b>
                </div>
                <div>
                  <span className="signal-label">Take-profit</span>
                  <b>4,210.00</b>
                </div>
                <div>
                  <span className="signal-label">Risk / reward</span>
                  <b>1 : 2</b>
                </div>
              </div>
              <div className="signal-reason">
                <span className="signal-label">Why</span>
                <span>Price broke above resistance after softer US jobs data</span>
              </div>
              <div className="signal-foot">
                <span>Valid until: 4 hours from issue</span>
                <span className="signal-tag">Illustrative example</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to read — fact cards */}
      <section className="section">
        <div className="container">
          <h2>How to Read a Trading Signal</h2>
          <div className="fact-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 22 }}>
            {READ_FIELDS.map(([t, w]) => (
              <div className="fact-card" key={t}>
                <span className="fact-label">{t}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {w}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inputs — icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Where Our Signals Come From</h2>
          <p className="lead">Each signal combines four layers of analysis:</p>
          <div className="grid-4" style={{ marginTop: 22 }}>
            {INPUTS.map((i) => (
              <div className="card" key={i.title}>
                <span className="icon-tile">{i.icon}</span>
                <h3>{i.title}</h3>
                <p style={{ marginBottom: 0 }}>{i.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            Learn more about the full process on our <Link to="/how-it-works">How It Works</Link> page.
          </p>
        </div>
      </section>

      {/* Signal types — fact cards */}
      <section className="section">
        <div className="container">
          <h2>Types of Signals You’ll Receive</h2>
          <div className="fact-grid" style={{ marginTop: 22 }}>
            {SIGNAL_TYPES.slice(0, 4).map(([t, w]) => (
              <div className="fact-card" key={t}>
                <span className="fact-label">{t}</span>
                <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                  {w}
                </span>
              </div>
            ))}
            <div className="fact-card fact-wide">
              <span className="fact-label">{SIGNAL_TYPES[4][0]}</span>
              <span className="fact-value" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>
                {SIGNAL_TYPES[4][1]}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Act your way — icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Act on Signals Your Way</h2>
          <div className="grid-3" style={{ marginTop: 22 }}>
            {ACT.map((a) => (
              <div className="card" key={a.title}>
                <span className="icon-tile">{a.icon}</span>
                <h3>{a.title}</h3>
                <p style={{ marginBottom: 0 }}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* vs signal groups — table + red flags */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity Signals vs WhatsApp and Telegram “Signal Groups”</h2>
          <p className="lead">
            In 2026, ASIC warned Australians several times about fake trading groups on WhatsApp and Telegram. Scammers
            pose as expert traders, post fake wins, and push people to fake platforms or “pump and dump” shares. Here
            is how Stakemoor Equity is different:
          </p>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Chat app “signal groups”</th>
                  <th>Stakemoor Equity signals</th>
                </tr>
              </thead>
              <tbody>
                {VS_GROUPS.map(([row, chat, sm]) => (
                  <tr key={row}>
                    <td>{row}</td>
                    <td>{chat}</td>
                    <td>{sm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card redflag-card" style={{ marginTop: 26 }}>
            <h3>Red Flags of Fake Signal Providers</h3>
            <ul className="cross-list" style={{ marginBottom: 0 }}>
              {RED_FLAGS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <p style={{ marginTop: 18 }}>
            If in doubt, check the ASIC Professional Register and report scams to Scamwatch. Learn more in our{' '}
            <Link to="/review">Stakemoor Equity Review</Link>.
          </p>
        </div>
      </section>

      {/* Accuracy */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Accurate Are AI Trading Signals?</h2>
          <div className="stat-quote" style={{ fontSize: 17, marginBottom: 26 }}>
            No signal is right every time, and anyone who claims otherwise is not being honest. What matters is how
            wins and losses balance out. For example, with a 1:2 risk/reward, a trader can lose half their trades and
            still come out ahead before costs. That is why every Stakemoor Equity signal includes a stop-loss and a
            clear target.
          </div>
        </div>
      </section>

      {/* Tips — numbered flow */}
      <section className="section">
        <div className="container">
          <h2>5 Tips for Using Trading Signals Well</h2>
          <div className="flow" style={{ marginTop: 22 }}>
            {TIPS.map(([title, text], i) => (
              <div className="flow-step" key={title}>
                <span className="flow-num" style={{ fontSize: 15, fontWeight: 700 }}>
                  {i + 1}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p style={{ marginBottom: 0 }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="section section-alt">
        <div className="container">
          <h2>Are Trading Signals Legal in Australia?</h2>
          <p className="lead">
            Yes. Trading signals are legal in Australia. Signals that are general information can be shared widely, but
            signals tailored to a person’s own financial situation are personal advice and need a licence from ASIC.
            Stakemoor Equity signals are general information only and do not consider your personal circumstances.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Start Getting AI Signals in 3 Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Pick your markets and start receiving signals on your dashboard.</li>
              </ul>
              <p>
                Explore markets: <Link to="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
                <Link to="/ai-forex-trading">AI Forex Trading</Link> |{' '}
                <Link to="/ai-gold-trading">AI Gold Trading</Link>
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
            Trading signals are general information only and do not consider your objectives, financial situation or
            needs. Trading crypto, forex and CFDs involves high risk. Most retail clients lose money trading CFDs. You
            could lose some or all of your deposit. Past performance does not guarantee future results. Please read our
            Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
