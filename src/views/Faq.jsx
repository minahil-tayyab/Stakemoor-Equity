'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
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
        'What exactly is Stakemoor Equity?',
        <p key="a">
          Stakemoor Equity is an AI trading platform that runs in your browser, built for Australians. It monitors
          crypto, forex, stock, gold and index markets 24/7 and converts the data into trade signals, which you can
          approve yourself or allow to run automatically within the limits you set.
        </p>,
      ],
      [
        'Who is eligible to join Stakemoor Equity?',
        <p key="a">
          Anyone aged 18 or over who lives in Australia may apply. A valid photo ID and proof of address will be needed
          to complete verification.
        </p>,
      ],
      [
        'How do I create an account?',
        <p key="a">
          Complete the short form on our homepage with your name, email and phone number. It takes about 2 minutes, and
          an account manager will phone you to assist with the next steps.
        </p>,
      ],
      [
        'Do I need any trading experience?',
        <p key="a">
          No. Stakemoor Equity is built for beginners. With Signal mode you approve each trade as you learn, and your
          account manager can guide you through the dashboard.
        </p>,
      ],
      [
        'Can I try a demo account?',
        <p key="a">
          Yes. You can practise using virtual funds before you trade with real money.
        </p>,
      ],
      [
        'Does Stakemoor Equity have an app?',
        <p key="a">
          No. There is no app to download. Stakemoor Equity runs in any web browser on your phone, tablet or computer.
          Any “Stakemoor Equity app” found in an app store is not ours.
        </p>,
      ],
    ],
  },
  {
    id: 'account-verification',
    title: 'Account and Verification',
    items: [
      [
        'How do I sign in to Stakemoor Equity?',
        <p key="a">
          Go to stakemoorequity-au.net and select “Log In” at the top of the page. Enter the email and password you
          registered with. Always confirm the web address before typing in your details.
        </p>,
      ],
      [
        'Which documents are required to verify my account?',
        <p key="a">
          You will need a photo ID (driver licence or passport) plus a proof of address dated within the last 3 months,
          for example a utility bill or bank statement.
        </p>,
      ],
      [
        'Why is identity verification required?',
        <p key="a">
          Australian anti-money-laundering (AML/KYC) rules make it a requirement. Verification safeguards your account
          against fraud and prevents criminals from misusing the platform.
        </p>,
      ],
      [
        'How long will verification take?',
        <p key="a">Most accounts are verified within 1–2 business days after your documents are uploaded.</p>,
      ],
      [
        'Am I allowed more than one account?',
        <p key="a">
          No. Each individual may hold a single Stakemoor Equity account. This helps us keep every account secure.
        </p>,
      ],
      [
        'What do I do if I want to close my account?',
        <p key="a">
          Get in touch with your account manager or email <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>. We will help you withdraw any remaining balance before
          the account is closed.
        </p>,
      ],
    ],
  },
  {
    id: 'deposits-withdrawals',
    title: 'Deposits and Withdrawals',
    items: [
      [
        'How much is the Stakemoor Equity minimum deposit?',
        <p key="a">
          The minimum deposit is AU$250. You can begin with that amount and add more later only if you decide to.
        </p>,
      ],
      [
        'What ways can I deposit money?',
        <p key="a">
          Deposits can be made by bank transfer, debit card or credit card. Every deposit is made in Australian
          dollars.
        </p>,
      ],
      [
        'Where is my money held?',
        <p key="a">
          Our partner broker, Vertex Markets, AFSL 412345, holds your funds in your own trading account.
          Stakemoor Equity does not hold any client money.
        </p>,
      ],
      [
        'How do I withdraw funds?',
        <p key="a">
          Log in, navigate to your dashboard and click “Withdraw”. Enter the amount and confirm. Withdrawals are
          returned to the same method you used for your deposit.
        </p>,
      ],
      [
        'How quickly are Stakemoor Equity withdrawals processed?',
        <p key="a">
          Withdrawals are usually processed within 1–3 business days. Your bank may need a little longer before the
          funds appear.
        </p>,
      ],
      [
        'Do you charge withdrawal fees?',
        <p key="a">No. Stakemoor Equity charges no withdrawal fees.</p>,
      ],
    ],
  },
  {
    id: 'ai-trading',
    title: 'AI and Trading',
    items: [
      [
        'How does the AI choose when to trade?',
        <p key="a">
          The AI examines live prices, chart patterns, economic data and news. Once it identifies a setup that matches
          your risk settings, it generates a signal. Find out more on our{' '}
          <Link href="/how-it-works">How It Works</Link> page.
        </p>,
      ],
      [
        'How do Signal mode and Automated mode differ?',
        <p key="a">
          In Automated mode, the AI places trades on your behalf within your limits. In Signal mode, you receive the
          trade idea and choose whether to place it. Switching between the two is possible at any time.
        </p>,
      ],
      [
        'Which markets can I trade?',
        <p key="a">
          Crypto (such as Bitcoin and Ethereum), forex pairs (such as AUD/USD), stocks, gold and silver, and indices
          including the ASX 200. Visit our <Link href="/ai-crypto-trading">AI Crypto Trading</Link>,{' '}
          <Link href="/ai-forex-trading">AI Forex Trading</Link> and{' '}
          <Link href="/ai-gold-trading">AI Gold Trading</Link> pages.
        </p>,
      ],
      [
        'Am I able to set my own risk limits?',
        <p key="a">
          Yes. You decide your stop-loss, take-profit, daily limit and the markets the AI is allowed to trade.
        </p>,
      ],
      [
        'Is it possible to stop the AI whenever I want?',
        <p key="a">
          Yes. A single click pauses all automated trading. Open trades remain visible on your dashboard so you can
          manage them yourself.
        </p>,
      ],
      [
        'Can Stakemoor Equity guarantee profits?',
        <p key="a">
          No. No platform can honestly promise profits. AI brings speed and discipline, but some trades will lose
          money.
        </p>,
      ],
      [
        'Which leverage levels does Stakemoor Equity offer?',
        <p key="a">
          Leverage varies by asset and follows ASIC limits for retail clients, for example up to 30:1 on major
          currency pairs and 2:1 on crypto. Less leverage means less risk.
        </p>,
      ],
    ],
  },
  {
    id: 'safety-regulation',
    title: 'Safety and Regulation',
    items: [
      [
        'Is Stakemoor Equity a legitimate platform or a scam?',
        <p key="a">
          Stakemoor Equity partners with a licensed broker that holds client funds, and we never promise guaranteed
          returns. We encourage you to verify our details yourself. Read the full breakdown in our{' '}
          <Link href="/review">Stakemoor Equity Review</Link>.
        </p>,
      ],
      [
        'Does Stakemoor Equity operate under regulation?',
        <p key="a">
          Stakemoor Equity operates as a technology platform. Vertex Markets places trades and holds funds, and it
          holds an Australian Financial Services Licence (AFSL 412345) issued by ASIC.
        </p>,
      ],
      [
        'How do you protect my data?',
        <p key="a">
          All data is secured with 256-bit SSL encryption, and your documents are stored safely under Australian
          privacy law. Review our Privacy Policy for more information.
        </p>,
      ],
      [
        'How can I recognise a fake Stakemoor Equity site or phone call?',
        <p key="a">
          Only use stakemoorequity-au.net. We will never request your passwords, bank PINs or remote access to your
          computer, and we will never request payment through gift cards or crypto sent to a personal wallet.
        </p>,
      ],
      [
        'I received a call from someone claiming to be Stakemoor Equity. What should I do?',
        <p key="a">
          If you are unsure, end the call and ring us back on 1800 786 456. If you believe it was a scam, report it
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
        'Is there a cost to join Stakemoor Equity?',
        <p key="a">
          No. Signing up costs nothing. The broker charges trading costs, such as spreads, on each trade.
        </p>,
      ],
      [
        'Which trading fees apply?',
        <p key="a">
          Standard broker spreads apply to every trade, along with overnight fees on positions held past market close. There is no inactivity fee. All fees appear in your
          dashboard before you trade.
        </p>,
      ],
      [
        'Will I owe tax on my trading profits?',
        <p key="a">
          Generally, yes. Depending on your situation, profits may be taxed as capital gains or income. You can download
          your trade history to share with a registered tax agent.
        </p>,
      ],
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      [
        'How can I get in touch with Stakemoor Equity?',
        <p key="a">
          Send an email to <a href="mailto:support@stakemoorequity-au.net">support@stakemoorequity-au.net</a>, call 1800 786 456, or complete the form on our <Link href="/contact">Contact</Link> page.
        </p>,
      ],
      [
        'When is your support team available?',
        <p key="a">You can reach our team Mon–Fri, 9am–6pm AEST.</p>,
      ],
      [
        'What is the role of my account manager?',
        <p key="a">
          Your account manager assists with setup, explains the dashboard, answers your questions and reviews your
          settings with you. They will never pressure you to deposit more.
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
        description="Answers to common Stakemoor Equity questions: sign-up, the AU$250 minimum deposit, withdrawals, how the AI trades, fees, tax and staying safe."
      />

      <div className="hero">
      <FloatingIcons />
        <div className="container center">
                    <h1>Stakemoor Equity FAQ: Clear Answers to Your Questions</h1>
          <p className="lead">
            Have a question before getting started? Below you will find straightforward, honest answers arranged by
            topic. If something is still unclear, our Australian support team will be glad to help.
          </p>
          <div className="hero-cta-row" style={{ justifyContent: 'center', marginBottom: 30 }}>
            <Link href="/" className="btn">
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
              Nothing matched your search. Try another word, or <Link href="/contact">get in touch with our support team</Link>.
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
                            <h2>Have Another Question?</h2>
              <p className="lead">
                Our Australian team is ready to assist. Reach out any time, or create your free account and your account
                manager will answer everything during your first call.
              </p>
              <p>
                Or reach support: support@stakemoorequity-au.net | 1800 786 456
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
