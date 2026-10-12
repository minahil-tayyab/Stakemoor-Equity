import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import RegistrationForm from '../components/RegistrationForm';
import FaqList from '../components/FaqList';
import RiskBox from '../components/RiskBox';
import FloatingIcons from '../components/FloatingIcons';

const GROUPS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    items: [
      [
        'What is Stakemoor Equity?',
        <p key="a">
          Stakemoor Equity is a browser-based AI trading platform for Australians. It scans crypto, forex, stock, gold
          and index markets 24/7 and turns the data into trade signals, which you can approve yourself or let run
          automatically within your limits.
        </p>,
      ],
      [
        'Who can join Stakemoor Equity?',
        <p key="a">
          Anyone 18 or older who lives in Australia can apply. You’ll need a valid photo ID and proof of address to
          finish verification.
        </p>,
      ],
      [
        'How do I sign up?',
        <p key="a">
          Fill in the short form on our homepage with your name, email and phone number. It takes about 2 minutes, and
          an account manager will call you to help with the next steps.
        </p>,
      ],
      [
        'Do I need trading experience?',
        <p key="a">
          No. Stakemoor Equity is designed for beginners. Signal mode lets you approve every trade while you learn, and
          your account manager can walk you through the dashboard.
        </p>,
      ],
      [
        'Is there a demo account?',
        <p key="a">
          Yes. You can practise with virtual funds before trading with real money.
        </p>,
      ],
      [
        'Is there a Stakemoor Equity app?',
        <p key="a">
          No. There is no app to download. Stakemoor Equity works in any web browser on your phone, tablet or
          computer. Any “Stakemoor Equity app” in an app store is not ours.
        </p>,
      ],
    ],
  },
  {
    id: 'account-verification',
    title: 'Account and Verification',
    items: [
      [
        'How do I log in to Stakemoor Equity?',
        <p key="a">
          Go to stakemoorequity-au.net and click “Log In” at the top of the page. Use the email and password you set
          up. Always check the web address before entering your details.
        </p>,
      ],
      [
        'What documents do I need to verify my account?',
        <p key="a">
          You’ll need a photo ID (driver licence or passport) and a proof of address dated in the last 3 months, such
          as a utility bill or bank statement.
        </p>,
      ],
      [
        'Why do I need to verify my identity?',
        <p key="a">
          Australian anti-money-laundering (AML/KYC) rules require it. Verification protects your account from fraud
          and stops criminals from misusing the platform.
        </p>,
      ],
      [
        'How long does verification take?',
        <p key="a">Most accounts are verified within 1–2 business days once your documents are uploaded.</p>,
      ],
      [
        'Can I have more than one account?',
        <p key="a">
          No. Each person can hold one Stakemoor Equity account. This helps us keep every account secure.
        </p>,
      ],
      [
        'How do I close my account?',
        <p key="a">
          Contact your account manager or email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>. We’ll help you withdraw any remaining balance before
          your account is closed.
        </p>,
      ],
    ],
  },
  {
    id: 'deposits-withdrawals',
    title: 'Deposits and Withdrawals',
    items: [
      [
        'What is the Stakemoor Equity minimum deposit?',
        <p key="a">
          The minimum deposit is AU$250. You can start with this amount and add more later only if you choose to.
        </p>,
      ],
      [
        'How can I deposit money?',
        <p key="a">
          You can deposit by bank transfer, debit card or credit card. All deposits are made in Australian
          dollars.
        </p>,
      ],
      [
        'Who holds my money?',
        <p key="a">
          Your funds are held by our partner broker, Vertex Markets, AFSL 412345, in your own trading account.
          Stakemoor Equity does not hold client money.
        </p>,
      ],
      [
        'How do I make a withdrawal?',
        <p key="a">
          Log in, go to your dashboard and click “Withdraw”. Enter the amount and confirm. Withdrawals are paid back to
          the same method you used to deposit.
        </p>,
      ],
      [
        'How long do Stakemoor Equity withdrawals take?',
        <p key="a">
          Withdrawals are usually processed within 1–3 business days. Your bank may take a little longer to show the
          funds.
        </p>,
      ],
      [
        'Are there withdrawal fees?',
        <p key="a">No. Stakemoor Equity does not charge withdrawal fees.</p>,
      ],
    ],
  },
  {
    id: 'ai-trading',
    title: 'AI and Trading',
    items: [
      [
        'How does the AI decide when to trade?',
        <p key="a">
          The AI studies live prices, chart patterns, economic data and news. When it spots a setup that fits your
          risk settings, it creates a signal. Learn more on our{' '}
          <Link to="/how-it-works">How It Works</Link> page.
        </p>,
      ],
      [
        'What is the difference between Automated and Signal mode?',
        <p key="a">
          In Automated mode, the AI places trades for you within your limits. In Signal mode, you get the trade idea
          and decide whether to place it. You can switch any time.
        </p>,
      ],
      [
        'What can I trade?',
        <p key="a">
          Crypto (like Bitcoin and Ethereum), forex pairs (like AUD/USD), stocks, gold and silver, and indices such as
          the ASX 200. See our <Link to="/ai-crypto-trading">AI Crypto Trading</Link>,{' '}
          <Link to="/ai-forex-trading">AI Forex Trading</Link> and{' '}
          <Link to="/ai-gold-trading">AI Gold Trading</Link> pages.
        </p>,
      ],
      [
        'Can I set my own risk limits?',
        <p key="a">
          Yes. You choose your stop-loss, take-profit, daily limit and which markets the AI can trade.
        </p>,
      ],
      [
        'Can I stop the AI at any time?',
        <p key="a">
          Yes. One click pauses all automated trading. Open trades stay visible on your dashboard so you can manage
          them yourself.
        </p>,
      ],
      [
        'Does Stakemoor Equity guarantee profits?',
        <p key="a">
          No. No platform can honestly guarantee profits. AI helps with speed and discipline, but some trades will lose
          money.
        </p>,
      ],
      [
        'What leverage does Stakemoor Equity use?',
        <p key="a">
          Leverage depends on the asset and follows ASIC limits for retail clients, for example up to 30:1 on major
          currency pairs and 2:1 on crypto. Lower leverage means lower risk.
        </p>,
      ],
    ],
  },
  {
    id: 'safety-regulation',
    title: 'Safety and Regulation',
    items: [
      [
        'Is Stakemoor Equity legit or a scam?',
        <p key="a">
          Stakemoor Equity works with a licensed broker that holds client funds, and we never promise guaranteed
          returns. We encourage you to check our details yourself. Read the full breakdown in our{' '}
          <Link to="/review">Stakemoor Equity Review</Link>.
        </p>,
      ],
      [
        'Is Stakemoor Equity regulated?',
        <p key="a">
          Stakemoor Equity is a technology platform. Trades are placed and funds are held by Vertex Markets, which
          holds an Australian Financial Services Licence (AFSL 412345) issued by ASIC.
        </p>,
      ],
      [
        'How is my data protected?',
        <p key="a">
          All data is protected with 256-bit SSL encryption, and your documents are stored securely under Australian
          privacy law. See our Privacy Policy for details.
        </p>,
      ],
      [
        'How can I spot a fake Stakemoor Equity website or caller?',
        <p key="a">
          Only use stakemoorequity-au.net. We will never ask for your passwords, bank PINs or remote access to your
          computer, and we never ask for payment in gift cards or crypto to a personal wallet.
        </p>,
      ],
      [
        'Someone called me claiming to be from Stakemoor Equity. What should I do?',
        <p key="a">
          If you’re unsure, hang up and call us back on 1800 786 456. If you think it was a scam, report it
          to Scamwatch at scamwatch.gov.au.
        </p>,
      ],
    ],
  },
  {
    id: 'fees-tax',
    title: 'Fees and Tax',
    items: [
      [
        'Does it cost anything to join Stakemoor Equity?',
        <p key="a">
          No. Registration is free. Trading costs, such as spreads, are charged by the broker on each trade.
        </p>,
      ],
      [
        'What trading fees will I pay?',
        <p key="a">
          Standard broker spreads apply to every trade, with overnight fees on positions held past market close. There is no inactivity fee. All fees are shown in your
          dashboard before you trade.
        </p>,
      ],
      [
        'Do I pay tax on my trading profits?',
        <p key="a">
          Generally, yes. Profits may be taxed as capital gains or income depending on your situation. You can download
          your trade history  to share with a registered tax agent.
        </p>,
      ],
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      [
        'How do I contact Stakemoor Equity?',
        <p key="a">
          Email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>, call 1800 786 456, or use the form on our <Link to="/contact">Contact</Link> page.
        </p>,
      ],
      [
        'What are your support hours?',
        <p key="a">Our team is available Mon–Fri, 9am–6pm AEST.</p>,
      ],
      [
        'What does my account manager do?',
        <p key="a">
          Your account manager helps you set up, explains the dashboard, answers questions and reviews your settings
          with you. They will never pressure you to deposit more.
        </p>,
      ],
    ],
  },
];

export default function Faq() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      items: g.items.filter(([question, answer]) => {
        const text = typeof answer === 'string' ? answer : answer.props.children;
        const flat = Array.isArray(text)
          ? text
              .map((t) => (typeof t === 'string' ? t : t && t.props && t.props.children ? t.props.children : ''))
              .join(' ')
          : text;
        return `${question} ${flat}`.toLowerCase().includes(q);
      }),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <>
      <Seo
        title="Stakemoor Equity FAQ | Deposits, Withdrawals, AI Trading and Safety"
        description="Answers to the most common Stakemoor Equity questions: how to sign up, the AU$250 minimum deposit, withdrawals, how the AI trades, fees, tax and staying safe."
      />

      <div className="hero">
      <FloatingIcons />
        <div className="container center">
                    <h1>Stakemoor Equity FAQ: Your Questions, Answered</h1>
          <p className="lead">
            Got a question before you start? You’ll find clear, honest answers below, grouped by topic. Can’t find
            what you need? Our Australian support team is happy to help.
          </p>
          <div className="hero-cta-row" style={{ justifyContent: 'center', marginBottom: 30 }}>
            <Link to="/" className="btn">
              Register Free
            </Link>
          </div>
          <div className="jump-links">
            {GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                {g.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <input
            className="faq-search"
            type="search"
            placeholder="Search the FAQ…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {filtered.length === 0 && (
            <p className="center" style={{ margin: '40px 0' }}>
              No answers matched your search. Try a different word, or <Link to="/contact">contact our support team</Link>.
            </p>
          )}

          {filtered.map((g) => (
            <div key={g.id} id={g.id} style={{ scrollMarginTop: 90, marginBottom: 44 }}>
              <h2>{g.title}</h2>
              <FaqList items={g.items} />
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-alt" id="register">
        <div className="container">
          <div className="cta-panel">
            <div>
                            <h2>Still Have a Question?</h2>
              <p className="lead">
                Our Australian team is here to help. Contact us any time, or create your free account and your account
                manager will answer everything on your first call.
              </p>
              <p>
                Or contact support: support@stakemoorequity-au.net | 1800 786 456
              </p>
            </div>
            <RegistrationForm compact />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <RiskBox>
            Trading crypto, forex and CFDs involves high risk and may not suit every investor. Most retail clients lose
            money trading CFDs. You could lose some or all of your deposit. Past performance does not guarantee future
            results. Stakemoor Equity does not provide financial or tax advice. Please read our Disclosure and Terms
            before trading.
          </RiskBox>
        </div>
      </section>
    </>
  );
}
