import React from 'react';
import './CtaSection.css';
import { IconPhone, IconChat } from '@/components/Icons';
import { CallNowButton } from '@/components/CallModal';
import { CONTACT_INFO } from '@/data/siteData';

export default function CtaSection({
  title = 'Need care at home?',
  paragraph = 'Speak to a care coordinator for a free assessment.'
}) {
  return (
    <section className="sec">
      <div className="w">
        <div className="cta">
          <div>
            <h2>{title}</h2>
            <p>{paragraph}</p>
          </div>

          <div className="btns">
            <CallNowButton className="btn p" trigger="Bottom CTA Call Now">
              <IconPhone />
              Call now
            </CallNowButton>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20IMAC%20Care%20Coordinator`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn ow"
            >
              <IconChat />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
