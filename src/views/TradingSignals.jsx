import Link from 'next/link';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const READ_FIELDS = [
  ['Trade direction', 'A Buy means the AI thinks the price will climb. A Sell means it expects a decline.'],
  ['Entry price', 'The level at which the trade is meant to open.'],
  ['Stop-loss level', 'The point where the trade closes to limit your loss if the setup fails.'],
  ['Take-profit level', 'The point where the trade closes to secure gains if the setup works.'],
  ['Risk-to-reward ratio', 'A 1:2 ratio means risking AU$10 in pursuit of AU$20.'],
  ['Confidence and reasoning', 'How convincing the setup is, and the thinking behind it. Nothing hidden.'],
];

const INPUTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
    title: 'Chart analysis',
    text: 'Trends, support and resistance, momentum, plus volume.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
    title: 'The economic calendar',
    text: 'Decisions from the RBA and US Fed, inflation figures and jobs data.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v12H8l-4 4z" />
        <path d="M8 8h8M8 11h5" />
      </svg>
    ),
    title: 'Market mood',
    text: 'Headlines and whether the mood is risk-on or risk-off.',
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
    title: 'A volatility filter',
    text: 'Avoids setups when markets are overly erratic or too thinly traded.',
  },
];

const SIGNAL_TYPES = [
  ['Buy or sell signal', 'A fresh trade idea including entry, stop-loss and take-profit'],
  ['Breakout notification', 'Price has cleared a key level'],
  ['Trend notification', 'A new trend could be taking shape'],
  ['Exit notification', 'The AI recommends closing or adjusting a trade that is open'],
  ['Risk notification', 'Major news or elevated volatility is approaching'],
];

const ACT = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Signal Mode: You Stay in Charge',
    text: 'Look over every signal, then place it in a single click, adjust the size or skip it.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a9 9 0 0 1 9 9M12 3a9 9 0 0 0-9 9" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
    title: 'Automated Mode: The AI Takes Over',
    text: (
      <>
        Allow the AI to act on signals automatically within your risk rules. Visit our{' '}
        <Link href="/automated-trading">Automated Trading</Link> page.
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
    title: 'Immediate Alerts',
    text: 'Receive a notification by email, SMS or browser push as soon as a new signal arrives.',
  },
];

const VS_GROUPS = [
  ['Where they arrive', 'Public and private chat groups', 'Your own secure, private dashboard'],
  ['Who runs them', 'Frequently anonymous “star traders”', 'A named company, ABN 51 234 567 890, working with a licensed broker partner'],
  ['Risk management', 'Seldom included', 'A stop-loss and take-profit attached to every signal'],
  ['Performance history', 'Screenshots, which are easy to fake', 'A complete trade log inside your account'],
  ['Pressure to deposit money', 'Frequent', 'Never'],
];

const RED_FLAGS = [
  'Promises of guaranteed returns or a “90% win rate”',
  'Invitations to WhatsApp or Telegram from strangers or so-called “celebrities”',
  'Pressure to move quickly, or a fee demanded before you can withdraw',
  'No company name, licence or physical address',
];

const TIPS = [
  ['Always use a stop-loss', 'Think of it as your safety net.'],
  ['Risk only a small portion per trade', 'For instance, 1-2% of your balance.'],
  ['Avoid chasing late signals', 'If price has already moved well beyond the entry, skip it.'],
  ['Focus on markets you understand', 'Switch the others off in your settings.'],
  ['Check in weekly, not constantly', 'A consistent plan works better than endless checking.'],
];

const FAQ = [
  [
    'Do AI trading signals actually work?',
    <p key="a">
      They can help you spot clearer setups more quickly, though no signal is correct every time. They perform best
      alongside a stop-loss, modest position sizes and a consistent plan.
    </p>,
  ],
  [
    'Do Stakemoor Equity signals cost anything?',
    <p key="a">
      Signals come with your Stakemoor Equity account. Creating an account is free, and the minimum deposit for
      trading is AU$250.
    </p>,
  ],
  [
    'Which markets do your signals cover?',
    <p key="a">
      Crypto (such as Bitcoin and Ethereum), forex pairs (such as AUD/USD), gold and silver, and major indices.
    </p>,
  ],
  [
    'How frequently will I receive signals?',
    <p key="a">
      That depends on market conditions and the markets you select. The AI only issues a signal when a setup
      satisfies its rules, so quieter days may bring very few, or none.
    </p>,
  ],
  [
    'Can I receive signals without automated trading?',
    <p key="a">Yes. With Signal mode, every signal reaches you and you choose whether to place the trade manually.</p>,
  ],
  [
    'Are trading signal groups on Telegram safe?',
    <p key="a">
      Many are not. ASIC has warned repeatedly that scammers use chat app groups to promote fake platforms and
      pump-and-dump schemes. Always verify the provider’s company details and licence.
    </p>,
  ],
];

export default function TradingSignals() {
  return (
    <>
      <Seo
        title="AI Trading Signals for Australians | Crypto, Forex and Gold Signals"
        description="Get AI trading signals for crypto, forex and gold with a clear entry, stop-loss and take-profit, delivered to a private dashboard, not a chat group."
      />

      <PageHero
        title="AI Trading Signals: Clear Trade Ideas, Delivered Straight to Your Dashboard"
        lead="Most traders do not fail because they lack ideas. They struggle when ideas are unclear and there is no plan for risk. Every Stakemoor Equity signal includes an entry, a stop-loss, a take-profit and the reasoning behind it. Signals arrive directly in your secure dashboard rather than a random chat group, and the next move is yours to decide."
        bullets={[
          'Signals across crypto, forex, gold and indices',
          'Every signal includes entry, stop-loss and take-profit',
          'Act with one click, or let the AI trade on your behalf',
          'Begin from AU$250',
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
          <h2>AI Trading Signals Explained</h2>
          <div className="stat-quote" style={{ fontSize: 17 }}>
            AI trading signals are trade ideas produced by artificial intelligence. The AI examines prices, chart
            patterns, economic data and market news, then recommends when to buy or sell an asset. A well-built signal
            contains an entry price, a stop-loss to cap losses and a take-profit target.
          </div>
        </div>
      </section>

      {/* Anatomy - visual signal card */}
      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <h2>What a Stakemoor Equity Signal Contains</h2>
              <p className="lead">
                This is how a signal appears on your dashboard. (Illustrative example only, not a real trade or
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
                  <span className="signal-label">Entry price</span>
                  <b>4,150.00</b>
                </div>
                <div>
                  <span className="signal-label">Stop-loss level</span>
                  <b>4,120.00</b>
                </div>
                <div>
                  <span className="signal-label">Take-profit level</span>
                  <b>4,210.00</b>
                </div>
                <div>
                  <span className="signal-label">Risk to reward</span>
                  <b>1 : 2</b>
                </div>
              </div>
              <div className="signal-reason">
                <span className="signal-label">Reason</span>
                <span>Price pushed through resistance after weaker US jobs figures</span>
              </div>
              <div className="signal-foot">
                <span>Valid for 4 hours from issue</span>
                <span className="signal-tag">Illustrative example</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to read - fact cards */}
      <section className="section">
        <div className="container">
          <h2>Making Sense of a Trading Signal</h2>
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

      {/* Inputs - icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Our Signals Are Generated</h2>
          <p className="lead">Every signal draws on four layers of analysis:</p>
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
            Learn more about the full process on our <Link href="/how-it-works">How It Works</Link> page.
          </p>
        </div>
      </section>

      {/* Signal types - fact cards */}
      <section className="section">
        <div className="container">
          <h2>The Kinds of Signals You’ll Receive</h2>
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

      {/* Act your way - icon cards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Use Signals the Way You Prefer</h2>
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

      {/* vs signal groups - table + red flags */}
      <section className="section">
        <div className="container">
          <h2>Stakemoor Equity Signals Compared with WhatsApp and Telegram “Signal Groups”</h2>
          <p className="lead">
            During 2026, ASIC repeatedly warned Australians about fake trading groups on WhatsApp and Telegram.
            Scammers pretend to be expert traders, share fabricated wins and steer people toward fake platforms or
            “pump and dump” shares. Here is how Stakemoor Equity differs:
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
            <h3>Warning Signs of Fake Signal Providers</h3>
            <ul className="cross-list" style={{ marginBottom: 0 }}>
              {RED_FLAGS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <p style={{ marginTop: 18 }}>
            If you are unsure, check the ASIC Professional Register and report scams to Scamwatch. Find out more in our{' '}
            <Link href="/review">Stakemoor Equity Review</Link>.
          </p>
        </div>
      </section>

      {/* Accuracy */}
      <section className="section section-alt">
        <div className="container">
          <h2>How Reliable Are AI Trading Signals?</h2>
          <div className="stat-quote" style={{ fontSize: 17, marginBottom: 26 }}>
            No signal is correct on every occasion, and anyone who says otherwise is not being truthful. What counts
            is how wins and losses balance out. For instance, with a 1:2 risk/reward, a trader can lose half of their
            trades and still finish ahead before costs. That is why every Stakemoor Equity signal carries a stop-loss
            and a clear target.
          </div>
        </div>
      </section>

      {/* Tips - numbered flow */}
      <section className="section">
        <div className="container">
          <h2>5 Tips for Getting the Most from Trading Signals</h2>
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
          <h2>Is It Legal to Use Trading Signals in Australia?</h2>
          <p className="lead">
            Yes. Trading signals are legal here. Signals presented as general information may be shared broadly, but
            anything tailored to an individual’s financial situation counts as personal advice and requires a licence
            from ASIC. Stakemoor Equity signals are general information only and do not take your personal
            circumstances into account.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Begin Receiving AI Signals in 3 Steps</h2>
              <ul className="check-list">
                <li>Sign up free in 2 minutes.</li>
                <li>Add funds from AU$250.</li>
                <li>Select your markets and begin receiving signals in your dashboard.</li>
              </ul>
              <p>
                Browse markets: <Link href="/ai-crypto-trading">AI Crypto Trading</Link> |{' '}
                <Link href="/ai-forex-trading">AI Forex Trading</Link> |{' '}
                <Link href="/ai-gold-trading">AI Gold Trading</Link>
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <h2>Common Questions About Trading Signals</h2>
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
