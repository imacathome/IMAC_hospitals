'use client';

import React, { useState } from 'react';
import './FaqSection.css';

export default function FaqSection({
  items = [],
  title = 'Frequently asked questions',
  eyebrow = 'FAQ',
  bgClass = 'mist'
}) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className={`sec ${bgClass}`}>
      <div className="w" style={{ maxWidth: 860 }}>
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        <div>
          {items.map((item, idx) => (
            <details key={idx} className="faq" open={openIndex === idx}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIndex((prev) => (prev === idx ? null : idx));
                }}
              >
                {item.q}
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
