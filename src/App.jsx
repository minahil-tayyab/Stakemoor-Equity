import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import AICryptoTrading from './pages/AICryptoTrading';
import AIForexTrading from './pages/AIForexTrading';
import AIGoldTrading from './pages/AIGoldTrading';
import AIStockTrading from './pages/AIStockTrading';
import Beginners from './pages/Beginners';
import TradingSignals from './pages/TradingSignals';
import AutomatedTrading from './pages/AutomatedTrading';
import Contact from './pages/Contact';
import DemoAccount from './pages/DemoAccount';
import Faq from './pages/Faq';
import HowItWorks from './pages/HowItWorks';
import Review from './pages/Review';
import RiskManagement from './pages/RiskManagement';
import WhatIsAITrading from './pages/WhatIsAITrading';
import WhyInvest from './pages/WhyInvest';
import ThankYou from './pages/ThankYou';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import RiskDisclosure from './pages/RiskDisclosure';
import Features from './pages/Features';
import Reviews from './pages/Reviews';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ai-crypto-trading" element={<AICryptoTrading />} />
          <Route path="/ai-forex-trading" element={<AIForexTrading />} />
          <Route path="/ai-gold-trading" element={<AIGoldTrading />} />
          <Route path="/ai-stock-trading" element={<AIStockTrading />} />
          <Route path="/ai-trading-for-beginners" element={<Beginners />} />
          <Route path="/ai-trading-signals" element={<TradingSignals />} />
          <Route path="/automated-trading" element={<AutomatedTrading />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/demo-account" element={<DemoAccount />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/review" element={<Review />} />
          <Route path="/risk-management-tools" element={<RiskManagement />} />
          <Route path="/what-is-ai-trading" element={<WhatIsAITrading />} />
          <Route path="/why-invest" element={<WhyInvest />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/risk-disclosure" element={<RiskDisclosure />} />
          <Route path="/features" element={<Features />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
