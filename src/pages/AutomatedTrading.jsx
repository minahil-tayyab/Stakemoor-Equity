import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';

const PROOF = [
  ['~85% of ASX equities volume is algorithmic', 'ASIC estimate, 2025'],
  ['Up to 94% of SPI 200 futures volume is algorithmic', 'ASIC estimate, 2025'],
  ['Global algorithmic trading market to reach US$42.99bn by 2030', 'Grand View Research'],
  ['Short-term and retail traders are the fastest-growing segment', 'Grand View Research'],
];

const TYPES = [
  ['How trades are chosen', 'Fixed “if-this-then-that” rules', 'Copies another trader', 'Machine learning reads live data'],
  ['Adapts to the market?', 'No, rules stay the same', 'Depends on the trader', 'Yes, it adjusts as conditions change'],
  ['Skill needed', 'Setup, sometimes coding', 'Picking the right trader', 'Low, guided setup'],
  ['Your control', 'Edit the code or settings', 'Limited', 'Full risk settings and kill switch'],
  ['Main risk', 'Rules stop working', 'Trader has a bad run', 'No AI is right every time'],
];

const SETTINGS = [
  ['Risk per trade', 'How much of your balance each trade can risk', '1% of balance'],
  ['Daily loss limit', 'Pauses trading if losses hit a set amount', 'Stop after AU$50 loss'],
  ['Max open trades', 'How many trades can run at once', '3 trades'],
  ['Markets', 'Which assets the AI can trade', 'Gold and AUD/USD only'],
  ['Trading hours', 'When automation is active', 'Overnight only'],
  ['Kill switch', 'Stops all automated trading instantly', 'One click'],
];

const PROS_CONS = [
  [
    'Trades 24/7 without you watching',
    'Removes fear and greed from decisions',
    'Reacts in seconds',
    'Follows your rules every time',
    'Saves hours each week',
  ],
  [
    'Losses can happen while you’re away',
    'Needs sensible settings to work well',
    'Sudden news can still cause slippage',
    'Past results don’t guarantee future returns',
    'Not a “set and forget” money machine',
  ],
];

const FAQ = [
  [
    'Is automated trading profitable?',
    <p key="a">
      It can be, but profit is never guaranteed. Automation helps you trade with discipline and speed, but results
      depend on market conditions and your settings.
    </p>,
  ],
  [
    'What is the best automated trading platform in Australia?',
    <p key="a">
      The best automated trading platform for you uses an ASIC-licensed broker, gives you full risk controls and a
      kill switch, shows clear fees, offers real support and never promises guaranteed profits.
    </p>,
  ],
  [
    'Can I start automated trading with AU$250?',
    <p key="a">
      Yes. AU$250 is the minimum deposit on Stakemoor Equity. Use a small risk per trade so your balance can handle
      normal ups and downs.
    </p>,
  ],
  [
    'Is automated trading the same as algorithmic trading?',
    <p key="a">
      They are closely related. Algorithmic trading uses computer rules to place trades. Automated trading is the
      wider term, and AI trading adds machine learning so the rules can adapt.
    </p>,
  ],
  [
    'Does automated trading run 24/7?',
    <p key="a">
      Crypto can be traded 24/7. Forex, gold and indices trade around 24 hours on weekdays. You can also limit
      automation to set hours.
    </p>,
  ],
  [
    'Can I turn automation off?',
    <p key="a">
      Yes. Use the kill switch to stop all automated trading at once, or switch to Signal mode to approve each trade
      yourself.
    </p>,
  ],
];

export default function AutomatedTrading() {
  return (
    <>
      <Seo
        title="Automated Trading Platform for Australians | Stakemoor Equity AI Auto Trading"
        description="Stakemoor Equity is an automated trading platform built for Australians. Set your rules, let AI trade crypto, forex and gold 24/7, and stop it any time with one click. Start from AU$250."
      />

      <PageHero
        title="The Automated Trading Platform That Works While You Don't"
        lead="Big investors stopped clicking “buy” and “sell” by hand years ago. Today, around 85% of share trading volume on the ASX is driven by algorithms, according to ASIC. Stakemoor Equity brings that same automation to everyday Australians: you set the rules, the AI does the watching and trading, and you can switch it off with one click."
        bullets={[
          'Fully automated or semi-automated trading',
          'Your rules, your limits, every trade',
          'One-click kill switch',
          'Start from AU$250',
        ]}
        chips={[
          ['XAU/USD', '4,152.40', '+0.62%', true],
          ['AUD/USD', '0.6582', '+0.12%', true],
          ['ASX 200', '8,512.30', '+0.33%', true],
        ]}
        cta="Start Automated Trading Free"
      />

      {/* Definition */}
      <section className="section">
        <div className="container">
          <h2>What Is an Automated Trading Platform?</h2>
          <p>
            An automated trading platform is software that opens, manages and closes trades for you based on set
            rules. You decide the conditions, such as how much to risk and which markets to trade. The platform then
            watches the market and places trades automatically when those conditions are met, without you needing to
            click.
          </p>
        </div>
      </section>

      {/* Market proof */}
      <section className="section section-alt">
        <div className="container">
          <h2>The Pros Already Automate. Now You Can Too.</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Fact</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {PROOF.map(([f, s]) => (
                  <tr key={f}>
                    <td>{f}</td>
                    <td>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Automation is no longer just for hedge funds. With AI, everyday traders can now use the same kind of
            rule-based, always-on approach.
          </p>
        </div>
      </section>

      {/* Types compared */}
      <section className="section">
        <div className="container">
          <h2>Types of Automated Trading: Compared</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Rule-based bot / EA</th>
                  <th>Copy trading</th>
                  <th>AI automated trading (Stakemoor Equity)</th>
                </tr>
              </thead>
              <tbody>
                {TYPES.map(([row, a, b, c]) => (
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
        </div>
      </section>

      {/* Trade lifecycle */}
      <section className="section section-alt">
        <div className="container">
          <h2>What Happens During an Automated Trade</h2>
          <ul className="check-list">
            <li>You set the rules: markets, risk per trade, daily limits and trading hours.</li>
            <li>The AI finds a setup: it scans prices, trends and news across your chosen markets.</li>
            <li>The trade opens: only if it passes every one of your rules.</li>
            <li>
              The trade is managed: stop-loss and take-profit are set at entry and can trail as price moves.
            </li>
            <li>The trade closes and is logged: every result appears on your dashboard with the reason it was opened.</li>
          </ul>
          <p>
            New to Stakemoor Equity? See the full sign-up process on our <Link to="/how-it-works">How It Works</Link>{' '}
            page.
          </p>
        </div>
      </section>

      {/* Settings table */}
      <section className="section">
        <div className="container">
          <h2>Your Automation, Your Rules</h2>
          <p>Automation does not mean giving up control. These are the settings you can adjust at any time:</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Setting</th>
                  <th>What it controls</th>
                  <th>Example</th>
                </tr>
              </thead>
              <tbody>
                {SETTINGS.map(([s, w, ex]) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td>{w}</td>
                    <td>{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Safeguards */}
      <section className="section section-alt">
        <div className="container">
          <h2>Built-In Safeguards on Every Account</h2>
          <ul className="check-list">
            <li>
              One-click kill switch: stop all automated trading instantly. ASIC now expects brokers and trading firms
              to have kill switches on their own algorithms by 2028. On Stakemoor Equity, you have one from day one.
            </li>
            <li>Automatic pause: trading stops when your daily loss limit is reached.</li>
            <li>News filter: the AI can avoid opening trades right before major announcements.</li>
            <li>
              Leverage within ASIC limits: retail leverage is capped, and negative balance protection applies through
              our ASIC-licensed broker Vertex Markets, AFSL 412345.
            </li>
            <li>Full trade log: see what the AI did and why, so nothing happens in a black box.</li>
          </ul>
        </div>
      </section>

      {/* Pros & cons */}
      <section className="section">
        <div className="container">
          <h2>Automated Trading: Pros and Cons</h2>
          <div className="compare">
            <div className="card">
              <h3>Pros</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[0].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>Cons</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                {PROS_CONS[1].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fit checklist */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is Automated Trading Right for You?</h2>
          <div className="grid-2">
            <div className="card">
              <h3>It may suit you if you:</h3>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li>Have little time to watch markets</li>
                <li>Find it hard to stick to a trading plan</li>
                <li>Want to trade overnight sessions while you sleep</li>
                <li>Are happy to start small and review results weekly</li>
              </ul>
            </div>
            <div className="card">
              <h3>It may not suit you if you:</h3>
              <ul className="cross-list" style={{ marginBottom: 0 }}>
                <li>Can’t afford to lose the money you deposit</li>
                <li>Expect fixed or guaranteed returns</li>
                <li>Never want to check on your account</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mistakes */}
      <section className="section">
        <div className="container">
          <h2>5 Automated Trading Mistakes to Avoid</h2>
          <ul className="cross-list">
            <li>“Set and forget”: check your dashboard at least once a week.</li>
            <li>Too much leverage: start low and increase only with experience.</li>
            <li>No daily limit: always set a loss limit before switching automation on.</li>
            <li>Too many markets at once: start with 1–3 markets you understand.</li>
            <li>
              Believing guaranteed-profit bots: any automated system promising fixed returns is a red flag. See how to
              spot fakes in our <Link to="/review">Stakemoor Equity Review</Link>.
            </li>
          </ul>
        </div>
      </section>

      {/* Legal */}
      <section className="section section-alt">
        <div className="container">
          <h2>Is Automated Trading Legal in Australia?</h2>
          <p>
            Yes. Automated and algorithmic trading is legal in Australia and widely used. Brokers offering CFDs to
            retail clients must hold an AFSL from ASIC, and ASIC has new rules for how market firms govern their
            trading algorithms. Always check who holds your funds and what licence they have.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Switch On Automated Trading in 3 Steps</h2>
              <ul className="check-list">
                <li>Register free in 2 minutes.</li>
                <li>Fund your account from AU$250.</li>
                <li>Set your rules, switch on Automated mode and let the AI work.</li>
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
            Automated trading of crypto, forex and CFDs involves high risk and may not suit every investor. Most retail
            clients lose money trading CFDs. You could lose some or all of your deposit, including while automation
            runs without your supervision. Past performance does not guarantee future results. Stakemoor Equity does
            not provide financial advice. Please read our Disclosure and Terms before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
