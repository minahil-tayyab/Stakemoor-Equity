'use client';

import { useEffect, useRef, useState } from 'react';

// Simulated live dashboard. Prices random-walk around a base every few
// seconds so the panel behaves like a live trading terminal.
const INSTRUMENTS = [
  { sym: 'XAU/USD', base: 4152.4, vol: 0.0009, volLabel: '14.2K' },
  { sym: 'BTC/USD', base: 68410, vol: 0.0014, volLabel: '38.6K' },
  { sym: 'AUD/USD', base: 0.6582, vol: 0.00035, volLabel: '21.4K' },
];

const W = 340;
const H = 190;
const PAD = 12;
const TICK_MS = 2500;
const MAX_POINTS = 42;

function fmt(sym, v) {
  if (sym === 'AUD/USD') return v.toFixed(4);
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function smoothPath(pts) {
  const d = [`M ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d.push(`C ${mx.toFixed(1)},${y0.toFixed(1)} ${mx.toFixed(1)},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`);
  }
  return d.join(' ');
}

// Deterministic seeded PRNG so the server-rendered chart matches the
// client's first render exactly (avoids hydration mismatches).
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSeries(inst, n = MAX_POINTS) {
  const rnd = mulberry32(42);
  const pts = [];
  let p = inst.base;
  for (let i = 0; i < n; i++) {
    p = p * (1 + (rnd() - 0.5) * 2 * inst.vol * 0.8);
    pts.push(p);
  }
  pts[n - 1] = inst.base;
  return pts;
}

export default function LiveDashboard() {
  const [active, setActive] = useState(0);
  const [series, setSeries] = useState(() => makeSeries(INSTRUMENTS[0]));
  const [dir, setDir] = useState(null);
  const instRef = useRef(INSTRUMENTS[0]);

  useEffect(() => {
    const id = setInterval(() => {
      const inst = instRef.current;
      setSeries((s) => {
        const last = s[s.length - 1];
        const drift = (Math.random() - 0.5) * 2 * inst.vol;
        const next = last * (1 + drift);
        setDir(drift >= 0 ? 'up' : 'down');
        return [...s.slice(1), next];
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  const switchInstrument = (i) => {
    setActive(i);
    instRef.current = INSTRUMENTS[i];
    setSeries(makeSeries(INSTRUMENTS[i]));
    setDir(null);
  };

  const inst = INSTRUMENTS[active];
  const price = series[series.length - 1];
  const changePct = ((price - inst.base) / inst.base) * 100;
  const high = Math.max(...series);
  const low = Math.min(...series);
  const min = Math.min(...series) * 0.999;
  const max = Math.max(...series) * 1.001;
  const y = (v) => PAD + ((max - v) / (max - min || 1)) * (H - PAD * 2);
  const pts = series.map((v, i) => [PAD + (i / (series.length - 1)) * (W - PAD * 2), y(v)]);
  const line = smoothPath(pts);
  const lastPt = pts[pts.length - 1];
  const area = `${line} L ${lastPt[0].toFixed(1)},${H - PAD} L ${pts[0][0].toFixed(1)},${H - PAD} Z`;

  return (
    <div className="chart-card" role="img" aria-label="Illustrative live dashboard">
      <div className="chart-head">
        <span className="live-dot" aria-hidden="true" />
        <span className="chart-sym">{inst.sym}</span>
        <div className="live-tabs">
          {INSTRUMENTS.map((ins, i) => (
            <button
              key={ins.sym}
              type="button"
              className={`live-tab${i === active ? ' active' : ''}`}
              onClick={() => switchInstrument(i)}
            >
              {ins.sym.split('/')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="live-price-row">
        <span className={`live-price${dir ? ` ${dir}` : ''}`}>{fmt(inst.sym, price)}</span>
        <span className={`live-change ${changePct >= 0 ? 'up' : 'down'}`}>
          {changePct >= 0 ? '▲' : '▼'} {Math.abs(changePct).toFixed(2)}%
        </span>
      </div>

      <div className="chart-body">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id="liveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1="0"
              x2={W}
              y1={H * f}
              y2={H * f}
              stroke="rgba(212,169,78,0.12)"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
          ))}
          <path d={area} fill="url(#liveFill)" />
          <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={lastPt[0]} cy={lastPt[1]} r="7" fill="var(--accent)" opacity="0.18" />
          <circle cx={lastPt[0]} cy={lastPt[1]} r="3.2" fill="var(--accent-strong)" />
        </svg>
      </div>

      <div className="live-stats">
        <span>
          High <b>{fmt(inst.sym, high)}</b>
        </span>
        <span>
          Low <b>{fmt(inst.sym, low)}</b>
        </span>
        <span>
          Vol <b>{inst.volLabel}</b>
        </span>
      </div>

      <p className="chart-caption">Simulated live market data - for illustration only</p>
    </div>
  );
}
