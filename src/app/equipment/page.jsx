import React from 'react';
import '@/components/ServicesGrid/ServicesGrid.css';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import AreaLinksSection from '@/components/AreaLinksSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { IconFile, IconTruck, IconShield } from '@/components/Icons';
import { SERVICE_DETAILS, FAQS, getImageUrl } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

const data = SERVICE_DETAILS[2]; // Equipment

export const metadata = {
  ...pageMeta({
    path: '/equipment',
    title: 'Hospital Bed, Oxygen & Wheelchair on Rent in Mumbai | IMAC',
    description:
      'Medical equipment on rent in Mumbai & Navi Mumbai: hospital beds, oxygen concentrators, BiPAP/CPAP, patient monitors & wheelchairs. Home delivery & setup.',
    imageKey: 'equipment_10',
    imageAlt: 'Medical equipment demonstration at home',
  }),
  keywords: [
    'hospital bed on rent mumbai',
    'oxygen concentrator rental thane',
    'bipap machine on rent mumbai',
    'medical equipment on rent navi mumbai',
    'wheelchair rental mumbai',
    'air mattress on rent mumbai'
  ],
};

export default function EquipmentPage() {
  return (
    <>
      <JsonLd
        type="Service"
        serviceName="Medical Equipment on Rent"
        serviceDescription="Prompt delivery, sanitised inspection, and professional installation of hospital beds, oxygen concentrators, BiPAP/CPAP, and patient monitors at home."
        serviceUrl="https://imacathome.co.in/equipment"
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'Medical Equipment at Home', url: 'https://imacathome.co.in/equipment' }
        ]}
      />
      <JsonLd
        type="FAQPage"
        faqItems={FAQS.equipment}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/#services' },
          { label: 'Medical Equipment at Home' }
        ]}
        eyebrow={data.eyebrow}
        title={data.heroH1}
        lead={data.heroLead}
        chips={data.chips}
        imageKey={data.imageKey}
      />

      {/* Equipment Catalogue Grid */}
      <section className="sec white">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Catalogue</span>
            <h2>Medical equipment for every recovery need</h2>
          </div>

          <div className="grid g4">
            {data.catalogue?.map((item, idx) => (
              <div key={idx} className="card">
                <div className="ph r32">
                  <img
                    src={getImageUrl(item.key, 600)}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div className="body">
                  <h3>{item.title}</h3>
                  <p style={{ marginBottom: 12 }}>{item.desc}</p>
                  <span className="quote" style={{ fontSize: 14 }}>Rental on request</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="sec mist">
        <div className="w split">
          <div>
            <span className="eyebrow">Rent medical equipment</span>
            <h2>Tell us what you need</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Share the required medical equipment model and your locality. We confirm availability, express delivery slot, and setup assistance.
            </p>
          </div>
          <div>
            <CallbackForm
              title="Rent medical equipments"
              defaultService="Medical Equipments"
            />
          </div>
        </div>
      </section>

      {/* Rental Made Simple */}
      <section className="sec">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Rental made simple</span>
            <h2>Delivered, set up and supported</h2>
          </div>

          <div className="grid g3">
            <div className="card f">
              <div className="ib">
                <IconFile />
              </div>
              <h3>Clear rental terms</h3>
              <p>Rental period, refundable deposit and ID proof explained upfront.</p>
            </div>

            <div className="card f">
              <div className="ib">
                <IconTruck />
              </div>
              <h3>Delivery &amp; pickup</h3>
              <p>Delivery, setup demo and pickup on request across our service areas.</p>
            </div>

            <div className="card f">
              <div className="ib">
                <IconShield />
              </div>
              <h3>Hygiene &amp; support</h3>
              <p>Sanitised, tested units with a dedicated patient support line.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mosaic */}
      <PhotoMosaic
        imageKeys={data.mosaic || []}
        eyebrow="Care that fits your home"
        title="Medical equipment, set up and supported"
        bgClass="white"
      />

      <AreaLinksSection bgClass="" />

      {/* FAQ */}
      <FaqSection
        items={FAQS.equipment}
        title="Medical equipment rental — questions answered"
      />

      <CtaSection
        title="Need medical equipment today?"
        paragraph="Call us right now and we will confirm stock availability in your area."
      />
    </>
  );
}
