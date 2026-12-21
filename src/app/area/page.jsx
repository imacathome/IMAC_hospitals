'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import '@/components/InnerHero/InnerHero.css';
import './area.css';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import { IconPin, IconClock, IconHeart, IconCheck, IconPhone, IconChat, IconArrowRight, IconStethoscope, IconUsers, IconBed, IconPulse } from '@/components/Icons';
import { CallNowButton } from '@/components/CallModal';
import { AREAS, AREA_DETAILS, CONTACT_INFO, FAQS, getImageUrl } from '@/data/siteData';

export default function AreaHubPage() {
  const [selectedArea, setSelectedArea] = useState(AREAS[0]);
  const areaData = AREA_DETAILS[selectedArea] || AREA_DETAILS[AREAS[0]];

  return (
    <>
      <section className="ph-hero">
        <div className="w">
          <div>
            <div className="crumb">
              <Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/area">Areas</Link> &nbsp;/&nbsp; <b>{selectedArea}</b>
            </div>

            <div className="areasel">
              {AREAS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setSelectedArea(a)}
                  className={selectedArea === a ? 'on' : ''}
                >
                  {a}
                </button>
              ))}
            </div>

            <span className="eyebrow">{selectedArea} · Home healthcare</span>
            <h1>Nurse at home in {selectedArea} — verified, trained &amp; nearby</h1>
            <p className="lead">{areaData.lead}</p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <CallNowButton className="btn p" area={selectedArea} trigger="Areas Page Call Now">
                <IconPhone />
                Call now
              </CallNowButton>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn o"
              >
                <IconChat />
                WhatsApp
              </a>
            </div>

            <div className="chips">
              <span className="chip">
                <IconPin />
                Serving {selectedArea}
              </span>
              <span className="chip">
                <IconClock />
                Quick response
              </span>
              <span className="chip">
                <IconHeart />
                Free replacement
              </span>
            </div>
          </div>

          <div>
            <CallbackForm
              title={`Book care in ${selectedArea}`}
              defaultArea={selectedArea}
              defaultService="Nursing at home"
            />
          </div>
        </div>
      </section>

      {/* Localities & Hospitals Split */}
      <section className="sec white">
        <div className="w">
          <div className="banner ph">
            <img
              src={getImageUrl(areaData.imageKey, 1200)}
              alt={`${selectedArea} cityscape and coverage`}
              loading="lazy"
            />
          </div>

          <div className="two">
            <div>
              <span className="eyebrow">Localities</span>
              <h2>Where we serve in {selectedArea}</h2>
              <div className="chips" style={{ marginTop: 20 }}>
                {areaData.localities.map((loc) => (
                  <span key={loc} className="chip">
                    <IconPin />
                    {loc}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: 18, color: '#6b736e', fontSize: 14.5 }}>
                Not listed? Call us — coverage expands regularly.
              </p>
            </div>

            <div>
              <span className="eyebrow">Nearby hospitals</span>
              <h2>Support close to you</h2>
              <ul className="list" style={{ marginTop: 20 }}>
                {areaData.hospitals.map((hosp) => (
                  <li key={hosp}>
                    <IconCheck />
                    <span>{hosp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services in this area */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Services</span>
            <h2>Our services in {selectedArea}</h2>
          </div>

          <div className="grid g4">
            <Link href="/nursing" className="card f">
              <div className="ib">
                <IconStethoscope />
              </div>
              <h3>Nursing</h3>
              <p>Available in {selectedArea}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/attendant" className="card f">
              <div className="ib">
                <IconUsers />
              </div>
              <h3>Attendant</h3>
              <p>Available in {selectedArea}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/equipment" className="card f">
              <div className="ib">
                <IconBed />
              </div>
              <h3>Medical Equipment</h3>
              <p>Available in {selectedArea}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/icu" className="card f">
              <div className="ib">
                <IconPulse />
              </div>
              <h3>ICU setup</h3>
              <p>Available in {selectedArea}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Local Teams Mosaic */}
      <PhotoMosaic
        imageKeys={['areas_02', 'areas_03', 'areas_04', 'areas_05', 'areas_06', 'areas_07']}
        eyebrow="Local care teams"
        title="Right here in your neighbourhood"
        bgClass="white"
      />

      <FaqSection
        items={FAQS.area}
        title={`${selectedArea} — questions answered`}
      />

      <CtaSection
        title={`Care in ${selectedArea}, starting today`}
        paragraph={`Our care coordinators are on call daily to arrange nurses, attendants, or medical equipment in ${selectedArea}.`}
      />
    </>
  );
}
