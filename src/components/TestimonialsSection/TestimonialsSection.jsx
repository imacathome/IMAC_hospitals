'use client';

import React, { useRef, useState } from 'react';
import './TestimonialsSection.css';
import { IconChevronLeft, IconChevronRight } from '@/components/Icons';
import { getImageUrl } from '@/data/siteData';

const QUOTE_PREVIEW_LIMIT = 155;

function getInitials(name = '') {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'I';
  return parts[0][0].toUpperCase();
}

function TestimonialCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const quote = String(item?.quote || '').trim();
  const isLong = quote.length > QUOTE_PREVIEW_LIMIT;
  const displayedQuote = !isLong || expanded
    ? quote
    : `${quote.slice(0, QUOTE_PREVIEW_LIMIT).trimEnd()}…`;
  const metaParts = [item?.area, item?.service].filter(Boolean);

  return (
    <article className="tcard">
      <div>
        <div className="tcard-top">
          <span className="tcard-quote-icon" aria-hidden="true">
            “
          </span>
        </div>

        <p className="tcard-quote">{displayedQuote}</p>
        {isLong && (
          <button
            type="button"
            className="tcard-toggle"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <div className="tcard-author">
        <div className="tcard-avatar" aria-hidden="true">
          {getInitials(item?.name)}
        </div>
        <div className="tcard-author-info">
          <div className="tcard-name">{item?.name}</div>
          {metaParts.length > 0 && (
            <div className="tcard-meta">{metaParts.join(' · ')}</div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection({
  testimonials = [],
  eyebrow = 'Patient stories',
  title = 'Happy Customers',
  subtitle = 'Don’t simply take our word for it — hear what families say about their experience with IMAC At Home.',
  bgClass = 'white',
}) {
  const trackRef = useRef(null);
  const items = Array.isArray(testimonials) ? testimonials.filter(Boolean) : [];

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.tcard');
    const step = card ? card.offsetWidth + 20 : 340;
    if (direction === 'right') {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else if (track.scrollLeft <= 10) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -step, behavior: 'smooth' });
    }
  };

  return (
    <section className={`sec ${bgClass}`} id="testimonials">
      <div className="w">
        <div className="tsec-head">
          <div className="head c" style={{ marginBottom: 0 }}>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {items.length > 1 && (
            <div className="tsec-nav">
              <button
                type="button"
                className="tsec-btn"
                onClick={() => scrollTrack('left')}
                aria-label="Previous customer testimonial"
              >
                <IconChevronLeft />
              </button>
              <button
                type="button"
                className="tsec-btn"
                onClick={() => scrollTrack('right')}
                aria-label="Next customer testimonial"
              >
                <IconChevronRight />
              </button>
            </div>
          )}
        </div>

        <div className="tsec-feature ph r217">
          <img
            src={getImageUrl('img46')}
            alt="Happy family with their IMAC At Home caregiver"
            loading="lazy"
          />
        </div>

        {items.length > 0 ? (
          <div className="tsec-track" ref={trackRef}>
            {items.map((item, idx) => (
              <TestimonialCard key={item._id || item.id || idx} item={item} />
            ))}
          </div>
        ) : (
          <div className="tsec-empty">
            <span className="tcard-quote-icon" aria-hidden="true">
              “
            </span>
            <p>
              Verified family stories will appear here as soon as they are published from the CMS.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
