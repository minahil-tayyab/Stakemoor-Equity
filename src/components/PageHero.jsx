import FloatingIcons from './FloatingIcons';

export default function PageHero({ title, lead, bullets = [], chips, cta, ctaHref = '#register' }) {
  return (
    <div className="hero">
      <FloatingIcons />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {bullets.length > 0 && (
              <ul className="check-list">
                {bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
            {chips && (
              <div className="market-chips" aria-label="Illustrative market data">
                {chips.map(([sym, price, change, up]) => (
                  <span className="chip" key={sym}>
                    <b>{sym}</b> {price}
                    <span className={up ? 'up' : 'down'}>
                      {up ? '▲' : '▼'} {change}
                    </span>
                  </span>
                ))}
              </div>
            )}
            {cta && (
              <div className="hero-cta-row">
                <a href={ctaHref} className="btn">
                  {cta}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
