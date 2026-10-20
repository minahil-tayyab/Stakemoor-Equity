'use client';

import { useState } from 'react';

// Accordion: only one question is open at a time.
export default function FaqList({ items }) {
  const [open, setOpen] = useState(null);

  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div className={`faq-item${open === i ? ' open' : ''}`} key={i}>
          <button
            type="button"
            className="faq-q"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {q}
            <span className="faq-icon" aria-hidden="true">
              {open === i ? '−' : '+'}
            </span>
          </button>
          {open === i && <div className="faq-body">{a}</div>}
        </div>
      ))}
    </div>
  );
}
