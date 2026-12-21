import React from 'react';
import Link from 'next/link';
import './InnerHero.css';
import { IconPhone, IconChat, IconCheck } from '@/components/Icons';
import { CallNowButton } from '@/components/CallModal';
import { getImageUrl, CONTACT_INFO } from '@/data/siteData';

export default function InnerHero({
  breadcrumbs = [],
  eyebrow,
  title,
  lead,
  chips = [],
  imageKey,
  customRight
}) {
  return (
    <section className="ph-hero">
      <div className="w">
        <div>
          <div className="crumb">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span> &nbsp;/&nbsp; </span>}
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <b>{crumb.label}</b>
                )}
              </React.Fragment>
            ))}
          </div>

          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <CallNowButton className="btn p" trigger={`${eyebrow || title || 'Page'} Hero Call Now`}>
              <IconPhone />
              Call now
            </CallNowButton>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20IMAC%20Care%20Team`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn o"
            >
              <IconChat />
              WhatsApp
            </a>
          </div>

          {chips.length > 0 && (
            <div className="chips">
              {chips.map((chip, idx) => (
                <span key={idx} className="chip">
                  <IconCheck />
                  {chip}
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          {customRight ? (
            customRight
          ) : imageKey ? (
            <div className="ph r45">
              <img
                src={getImageUrl(imageKey, 900)}
                alt={title}
                loading="eager"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
