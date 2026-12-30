import React from 'react';
import Link from 'next/link';
import '@/components/InnerHero/InnerHero.css';
import '@/components/ServicesGrid/ServicesGrid.css';
import { notFound } from 'next/navigation';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import {
  IconPin,
  IconClock,
  IconHeart,
  IconCheck,
  IconPhone,
  IconChat,
  IconArrowRight,
  IconStethoscope,
  IconUsers,
  IconBed,
  IconPulse
} from '@/components/Icons';
import { AREAS, AREA_DETAILS, CONTACT_INFO, FAQS, getImageUrl } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

export async function generateStaticParams() {
  return AREAS.map((area) => ({
    slug: area.toLowerCase().replace(/\s+/g, '-'),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const areaKey = Object.keys(AREA_DETAILS).find(
    (key) => key.toLowerCase().replace(/\s+/g, '-') === slug
  );

  if (!areaKey) {
    return { title: 'Area Not Found | IMAC AT HOME' };
  }

  const area = AREA_DETAILS[areaKey];

  return {
    ...pageMeta({
      path: `/area/${slug}`,
      title: `Nurse & Patient Attendant at Home in ${area.name} | IMAC`,
      description: area.metaDescription,
      imageKey: area.imageKey,
      imageAlt: 'Evening tea on the balcony with a caregiver',
    }),
    keywords: [
      `home nursing ${area.name.toLowerCase()}`,
      `nurse at home in ${area.name.toLowerCase()}`,
      `patient attendant ${area.name.toLowerCase()}`,
      `home healthcare ${area.name.toLowerCase()}`,
      `hospital bed on rent ${area.name.toLowerCase()}`,
      `icu setup at home ${area.name.toLowerCase()}`
    ],
  };
}

export default async function AreaSlugPage({ params }) {
  const { slug } = await params;
  const areaKey = Object.keys(AREA_DETAILS).find(
    (key) => key.toLowerCase().replace(/\s+/g, '-') === slug
  );

  if (!areaKey) {
    notFound();
  }

  const area = AREA_DETAILS[areaKey];

  return (
    <>
      <JsonLd
        type="Service"
        serviceName={`Home Healthcare Services in ${area.name}`}
        serviceDescription={area.metaDescription}
        serviceUrl={`https://imacathome.co.in/area/${slug}`}
        areaServed={[area.name, ...area.localities]}
      />
      <JsonLd
        type="FAQPage"
        faqItems={FAQS.area}
      />
      <JsonLd
        type="BreadcrumbList"
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'Areas', url: 'https://imacathome.co.in/area' },
          { name: area.name, url: `https://imacathome.co.in/area/${slug}` }
        ]}
      />

      <section className="ph-hero">
        <div className="w">
          <div>
            <div className="crumb">
              <Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/area">Areas</Link> &nbsp;/&nbsp; <b>{area.name}</b>
            </div>

            <span className="eyebrow">{area.name} · Local Coverage</span>
            <h1>Nurse at home in {area.name} — verified, trained &amp; nearby</h1>
            <p className="lead">{area.lead}</p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href={`tel:${CONTACT_INFO.phone}`} className="btn p">
                <IconPhone />
                Call now
              </a>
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
                Serving {area.name}
              </span>
              <span className="chip">
                <IconClock />
                Fast arrival
              </span>
              <span className="chip">
                <IconHeart />
                Free replacement
              </span>
            </div>
          </div>

          <div>
            <CallbackForm
              title={`Book care in ${area.name}`}
              defaultArea={area.name}
              defaultService="Nursing at home"
            />
          </div>
        </div>
      </section>

      {/* Localities & Hospitals */}
      <section className="sec white">
        <div className="w">
          <div className="banner ph">
            <img
              src={getImageUrl(area.imageKey, 1200)}
              alt={`${area.name} cityscape and local area`}
              loading="lazy"
            />
          </div>

          <div className="two">
            <div>
              <span className="eyebrow">Localities</span>
              <h2>Where we serve in {area.name}</h2>
              <div className="chips" style={{ marginTop: 20 }}>
                {area.localities.map((loc) => (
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
                {area.hospitals.map((hosp) => (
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
            <h2>Our services in {area.name}</h2>
          </div>

          <div className="grid g4">
            <Link href="/nursing" className="card f">
              <div className="ib">
                <IconStethoscope />
              </div>
              <h3>Nursing</h3>
              <p>Available in {area.name}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/attendant" className="card f">
              <div className="ib">
                <IconUsers />
              </div>
              <h3>Attendant</h3>
              <p>Available in {area.name}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/equipment" className="card f">
              <div className="ib">
                <IconBed />
              </div>
              <h3>Medical Equipment</h3>
              <p>Available in {area.name}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>

            <Link href="/icu" className="card f">
              <div className="ib">
                <IconPulse />
              </div>
              <h3>ICU setup</h3>
              <p>Available in {area.name}</p>
              <span className="link" style={{ marginTop: 12 }}>
                Explore <IconArrowRight />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Mosaic */}
      <PhotoMosaic
        imageKeys={['areas_02', 'areas_03', 'areas_04', 'areas_05', 'areas_06', 'areas_07']}
        eyebrow="Local care teams"
        title="Right here in your neighbourhood"
        bgClass="white"
      />

      <FaqSection
        items={FAQS.area}
        title={`${area.name} — questions answered`}
      />

      <CtaSection
        title={`Care in ${area.name}, starting today`}
        paragraph={`Our care coordinators are on call daily to arrange nurses, attendants, or medical equipment in ${area.name}.`}
      />
    </>
  );
}
