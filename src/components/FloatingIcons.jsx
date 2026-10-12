// Decorative floating trading icons in hero backgrounds.
// Low opacity, pointer-events none, hidden on small screens and
// when the user prefers reduced motion (handled in CSS).
export default function FloatingIcons() {
  return (
    <div aria-hidden="true">
      <span className="float-icon" style={{ top: '16%', right: '5%', '--float-dur': '7s', '--float-delay': '0s', '--float-dist': '-14px' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3v12M7 3l-3 3M7 3l3 3" opacity="0" />
          <line x1="8" y1="4" x2="8" y2="15" />
          <rect x="5" y="6" width="6" height="5" rx="1" />
          <line x1="16" y1="7" x2="16" y2="20" />
          <rect x="13" y="10" width="6" height="6" rx="1" />
        </svg>
      </span>
      <span className="float-icon" style={{ bottom: '14%', left: '3%', '--float-dur': '8s', '--float-delay': '1.2s', '--float-dist': '-12px' }}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 17l5-5 3 3 7-8" />
          <path d="M14 7h4v4" />
        </svg>
      </span>
      <span className="float-icon" style={{ bottom: '12%', right: '12%', '--float-dur': '9s', '--float-delay': '0.6s', '--float-dist': '-16px' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v10M15.5 9.5c-.7-1-2-1.5-3.5-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3.5.8 3.5 2-1.3 2-3.5 2c-1.5 0-2.8-.5-3.5-1.5" />
        </svg>
      </span>
      <span className="float-icon" style={{ top: '10%', left: '42%', '--float-dur': '8.5s', '--float-delay': '2s', '--float-dist': '-10px' }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 20V12M12 20V5M19 20v-7" />
        </svg>
      </span>
      <span className="float-icon" style={{ bottom: '22%', right: '30%', '--float-dur': '7.5s', '--float-delay': '1.8s', '--float-dist': '-12px' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12l4-4 3 3 5-7 6 8" />
        </svg>
      </span>
    </div>
  );
}
