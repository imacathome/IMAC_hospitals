import React from 'react';
import Image from 'next/image';
import './Hero.css';
import { IconPhone, IconChat, IconShield, IconClock, IconHeart, IconUsers } from '@/components/Icons';
import { CallNowButton } from '@/components/CallModal';
import { CONTACT_INFO, getImageUrl } from '@/data/siteData';

export default function Hero() {
  return (
    <section className="hero">
      <div className="w">
        <div>
          <span className="eyebrow">
            Home healthcare · Mumbai Metropolitan Region
          </span>
          <h1>
            Trusted Nurses &amp; Caretakers at home —{' '}
            <em>across Western Mumbai, Central Mumbai &amp; Navi Mumbai</em>
          </h1>
          <p className="lead">
            Professional, compassionate care for post-surgery recovery, elderly and bedridden patients — with verified caregivers, a dedicated coordinator and transparent pricing.
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <CallNowButton className="btn p" trigger="Home Hero Call Now">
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
              WhatsApp us
            </a>
          </div>

          <div className="chips">
            <span className="chip">
              <IconShield />
              Verified caregivers
            </span>
            <span className="chip">
              <IconClock />
              Fast start
            </span>
            <span className="chip">
              <IconHeart />
              Free replacement
            </span>
          </div>
        </div>

        <div className="heroimg">
          <div className="ph">
            <Image
              src={getImageUrl('home_01')}
              alt="IMAC At Home nurse with family"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 440px"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className="float b">
            <span className="ib">
              <IconShield />
            </span>
            <span>
              Verified staff
              <small>Identity &amp; reference checks</small>
            </span>
          </div>

          <div className="float a">
            <span className="ib">
              <IconUsers />
            </span>
            <span>
              Dedicated coordinator
              <small>One point of contact</small>
            </span>
          </div>

          <div className="pulse">
            <IconHeart />
          </div>
        </div>
      </div>
    </section>
  );
}
