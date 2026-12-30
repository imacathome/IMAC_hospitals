import React from 'react';
import './PhotoMosaic.css';
import { getImageAlt, getImageUrl } from '@/data/siteData';

export default function PhotoMosaic({
  imageKeys = [],
  eyebrow,
  title,
  bgClass = ''
}) {
  const primary = imageKeys.slice(0, 6);
  const extra = imageKeys.slice(6);

  return (
    <section className={`sec ${bgClass}`}>
      <div className="w">
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        <div className="mos">
          {primary.map((key, i) => {
            const spanClass = ['a', 'b', '', '', 'b', ''][i % 6];
            return (
              <div key={`${key}-${i}`} className={`ph ${spanClass}`}>
                <img
                  src={getImageUrl(key, 800)}
                  alt={getImageAlt(key)}
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>

        {extra.length > 0 && (
          <div className="mos-extra">
            {extra.map((key, i) => (
              <div key={`${key}-extra-${i}`} className="ph r169">
                <img
                  src={getImageUrl(key, 800)}
                  alt={getImageAlt(key)}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
