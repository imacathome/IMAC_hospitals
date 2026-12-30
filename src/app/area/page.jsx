import React from 'react';
import Link from 'next/link';
import '@/components/InnerHero/InnerHero.css';
import '@/components/ServicesGrid/ServicesGrid.css';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { IconPin, IconArrowRight, IconStethoscope, IconUsers, IconBed, IconPulse } from '@/components/Icons';
import { AREAS, AREA_DETAILS, FAQS, SERVICE_DETAILS } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  path: '/area',
  title: 'Areas We Serve in Mumbai & Navi Mumbai | IMAC AT HOME',
  description:
    'Home healthcare across Western Mumbai, Central Mumbai and Navi Mumbai. Verified nurses, caretakers, medical equipment, physiotherapy and home ICU setup.',
  imageKey: 'areas_01',
  imageAlt: 'Evening tea on the balcony with a caregiver',
});

export default function AreaHubPage() {
  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'Areas', url: 'https://imacathome.co.in/area' }
        ]}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Areas' }
        ]}
        eyebrow="Where we serve"
        title="Home healthcare across Mumbai Metropolitan Region"
        lead="Verified nurses, caretakers, medical equipment, physiotherapy and home ICU setup across Western Mumbai, Central Mumbai and Navi Mumbai."
        customRight={
          <CallbackForm
            title="Request a callback"
            defaultService="Nursing at home"
          />
        }
      />

      {/* One card per area, linking to its own page */}
      <section className="sec white">
        <div className="w">
          <div className="grid g3">
            {AREAS.map((name) => {
              const area = AREA_DETAILS[name];
              return (
                <div key={name} className="card f">
                  <div className="ib">
                    <IconPin />
                  </div>
                  <h2 style={{ fontSize: 22 }}>{name}</h2>
                  <p>{area.lead}</p>
                  <div className="chips" style={{ marginTop: 16 }}>
                    {area.localities.map((loc) => (
                      <span key={loc} className="chip">{loc}</span>
                    ))}
                  </div>
                  <Link href={`/area/${area.slug}`} className="link" style={{ marginTop: 16 }}>
                    Nurse at home in {name} <IconArrowRight />
                  </Link>
                </div>
              );
            })}
          </div>
          <p style={{ marginTop: 18, color: '#6b736e', fontSize: 14.5 }}>
            Not listed? Call us — coverage expands regularly.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Services</span>
            <h2>Four ways we care for your family at home</h2>
          </div>

          <div className="grid g4">
            <Link href="/nursing" className="card f">
              <div className="ib">
                <IconStethoscope />
              </div>
              <h3>Nursing</h3>
              <p>{SERVICE_DETAILS[0].description}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/attendant" className="card f">
              <div className="ib">
                <IconUsers />
              </div>
              <h3>Attendant</h3>
              <p>{SERVICE_DETAILS[1].description}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/equipment" className="card f">
              <div className="ib">
                <IconBed />
              </div>
              <h3>Medical Equipment</h3>
              <p>{SERVICE_DETAILS[2].description}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/icu" className="card f">
              <div className="ib">
                <IconPulse />
              </div>
              <h3>ICU setup</h3>
              <p>{SERVICE_DETAILS[3].description}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <PhotoMosaic
        imageKeys={['areas_02', 'areas_03', 'areas_04', 'areas_05', 'areas_06', 'areas_07']}
        eyebrow="Local care teams"
        title="Right here in your neighbourhood"
        bgClass="white"
      />

      <FaqSection
        items={FAQS.area}
        title="Frequently asked questions"
      />

      <CtaSection />
    </>
  );
}
