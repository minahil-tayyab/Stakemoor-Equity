'use client';

import { useEffect, useState } from 'react';

// Scrolling live-market ticker (simulated prices).
const INSTRUMENTS = [
  { sym: 'XAU/USD', base: 4152.4, vol: 0.0009 },
  { sym: 'BTC/USD', base: 68410, vol: 0.0014 },
  { sym: 'ETH/USD', base: 3215.8, vol: 0.0013 },
  { sym: 'AUD/USD', base: 0.6582, vol: 0.00035 },
  { sym: 'EUR/USD', base: 1.0843, vol: 0.0003 },
  { sym: 'USD/JPY', base: 155.82, vol: 0.0003 },
  { sym: 'ASX 200', base: 8512.3, vol: 0.0004 },
  { sym: 'S&P 500', base: 5982.1, vol: 0.0005 },
  { sym: 'XAG/USD', base: 34.12, vol: 0.0011 },
];

const TICK_MS = 2000;

function fmt(sym, v) {
  if (sym === 'AUD/USD' || sym === 'EUR/USD') return v.toFixed(4);
  if (sym === 'XAG/USD') return v.toFixed(2);
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function LiveTicker() {
  const [items, setItems] = useState(() =>
    INSTRUMENTS.map((i) => ({ ...i, price: i.base, change: 0, dir: null }))
  );

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.map((it) => {
          const step = (Math.random() - 0.5) * 2 * it.vol;
          const price = it.price * (1 + step);
          const change = ((price - it.base) / it.base) * 100;
          return { ...it, price, change, dir: step >= 0 ? 'up' : 'down' };
        })
      );
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  // Duplicate the list so the marquee loops seamlessly.
  const doubled = [...items, ...items];

  return (
    <div>
      <div className="market-ticker" aria-label="Simulated live market ticker">
        <span className="mt-label">
          <span className="live-dot" aria-hidden="true" />
          LIVE MARKETS
        </span>
        <div className="market-ticker-track">
          {doubled.map((it, i) => (
            <span className="market-ticker-item" key={i}>
              <span className="mt-sym">{it.sym}</span>
              <span className={`mt-price${it.dir ? ` ${it.dir}` : ''}`}>{fmt(it.sym, it.price)}</span>
              <span className={`mt-change ${it.change >= 0 ? 'up' : 'down'}`}>
                {it.change >= 0 ? '▲' : '▼'} {Math.abs(it.change).toFixed(2)}%
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className="snapshot-caption">Simulated live market data - for illustration only</p>
    </div>
  );
}
