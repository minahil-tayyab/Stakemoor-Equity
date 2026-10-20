import Script from 'next/script';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import ScrollToTop from '../src/components/ScrollToTop';
import '../src/index.css';
import 'intl-tel-input/styles';

export const metadata = {
  metadataBase: new URL('https://stakemoorequity-au.net'),
  title: {
    default: 'Stakemoor Equity AI | AI Trading Platform in Australia from AU$250',
    template: '%s',
  },
  description:
    'Stakemoor Equity AI is a browser-based AI trading platform for Australians. Trade crypto, forex, stocks and commodities with AI insights from AU$250.',
  verification: {
    google: 'tRJOgfcmHgTvwcL6yWzD9m1wGm0GUOvIwiUpi_M5Aes',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230C1410'/%3E%3Cpath d='M16 5l9 11-9 11-9-11z' fill='none' stroke='%23D4A94E' stroke-width='2'/%3E%3Ctext x='16' y='21' font-family='Arial, sans-serif' font-size='14' fill='%23D4A94E' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body>
        <div className="app">
          <Header />
          <main className="main">{children}</main>
          <Footer />
        </div>
        <ScrollToTop />
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-H2TNH7G66F" />
        <Script id="gtag-init">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-H2TNH7G66F');`}
        </Script>
      </body>
    </html>
  );
}
