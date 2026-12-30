import React from 'react';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import StepsSection from '@/components/StepsSection';
import AreaLinksSection from '@/components/AreaLinksSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { IconCheck, IconX } from '@/components/Icons';
import { SERVICE_DETAILS, FAQS, getImageUrl } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

const data = SERVICE_DETAILS[3]; // ICU

export const metadata = {
  ...pageMeta({
    path: '/icu',
    title: 'ICU Setup at Home in Mumbai — Doctor-Led Critical Care | IMAC',
    description:
      'ICU setup at home in Mumbai & Navi Mumbai: monitors, ventilators, BiPAP, hospital beds and ICU-trained nurses for medically stable patients.',
    imageKey: 'icu_03',
    imageAlt: 'Home ICU room',
  }),
  keywords: [
    'home icu setup mumbai',
    'icu setup at home thane',
    'critical care at home navi mumbai',
    'ventilator at home mumbai',
    'icu nurse at home mumbai'
  ],
};

export default function IcuPage() {
  const icuComponents = [
    'Multi-parameter patient monitor (ECG, SpO2, NIBP, Temp)',
    'Oxygen concentrator or cylinder; BiPAP or ventilator support',
    'Electric ICU bed, air mattress, suction and infusion pumps',
    'ICU-trained nurses in 12 or 24-hour shifts',
    'Doctor visits and reviews as planned',
    'Emergency escalation plan to a nearby hospital'
  ];

  const suitableCases = [
    'Stable patients after ICU discharge',
    'Long-term oxygen or BiPAP dependence',
    'Palliative and chronic critical care'
  ];

  const unsuitableCases = [
    'Unstable or rapidly deteriorating patients',
    'Needs only a hospital can provide',
    'Homes without space, power backup or access'
  ];

  return (
    <>
      <JsonLd
        type="Service"
        serviceName="ICU Setup at Home"
        serviceDescription="Doctor-led intensive care setup at home with multi-parameter monitoring, ventilatory support, ICU-trained nurses, and emergency escalation."
        serviceUrl="https://imacathome.co.in/icu"
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'ICU Setup at Home', url: 'https://imacathome.co.in/icu' }
        ]}
      />
      <JsonLd
        type="FAQPage"
        faqItems={FAQS.icu}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/#services' },
          { label: 'ICU Setup at Home' }
        ]}
        eyebrow={data.eyebrow}
        title={data.heroH1}
        lead={data.heroLead}
        chips={data.chips}
        imageKey={data.imageKey}
      />

      {/* What's Included */}
      <section className="sec white">
        <div className="w split">
          <div>
            <span className="eyebrow">What’s included</span>
            <h2>A complete home ICU, planned around the patient</h2>
            <ul className="list" style={{ marginTop: 22 }}>
              {icuComponents.map((item, idx) => (
                <li key={idx}>
                  <IconCheck />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ph r43">
            <img
              src={getImageUrl('icu_02')}
              alt="Doctor and nurse team round at home"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Honest Guidance: Is Home ICU Right? */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Honest guidance</span>
            <h2>Is home ICU right for your family?</h2>
            <p>The decision rests with the treating doctor. We never promise what a home cannot safely deliver.</p>
          </div>

          <div className="two">
            <div className="card f">
              <h3>Often suitable</h3>
              <ul className="list" style={{ marginTop: 16 }}>
                {suitableCases.map((caseItem, idx) => (
                  <li key={idx}>
                    <IconCheck />
                    <span>{caseItem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card f">
              <h3>Not suitable</h3>
              <ul className="list no" style={{ marginTop: 16 }}>
                {unsuitableCases.map((caseItem, idx) => (
                  <li key={idx}>
                    <IconX />
                    <span>{caseItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Request an ICU Plan Form */}
      <section className="sec white">
        <div className="w split">
          <div>
            <span className="eyebrow">Request an ICU plan</span>
            <h2>Talk to our ICU Experts</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              A free assessment call, with no obligation. We coordinate with your treating doctor.
            </p>
          </div>
          <div>
            <CallbackForm
              title="Request an ICU plan"
              defaultService="ICU setup at home"
            />
          </div>
        </div>
      </section>

      {/* Mosaic */}
      <PhotoMosaic
        imageKeys={data.mosaic || []}
        eyebrow="Doctor-led, nurse-delivered"
        title="Critical care, closer to family"
        bgClass="mist"
      />

      {/* Steps */}
      <StepsSection
        title="How we set up your home ICU"
        eyebrow="Process"
        customSteps={[
          { title: 'Doctor review', desc: 'Prescription and care plan.' },
          { title: 'Home survey', desc: 'Space, power and access check.' },
          { title: 'Setup', desc: 'Install, test and hand over.' },
          { title: '24×7 care', desc: 'Nurses, reviews and escalation.' }
        ]}
      />

      {/* Transparent Costs Table */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Transparent costs</span>
            <h2>An itemised quote, never a surprise</h2>
          </div>

          <div>
            <table className="t">
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Billing</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Medical equipment bundle (monitor, bed, oxygen)</td>
                  <td>Per day / month</td>
                  <td>On request</td>
                </tr>
                <tr>
                  <td>ICU-trained nurse</td>
                  <td>Per 12 / 24 h</td>
                  <td>On request</td>
                </tr>
                <tr>
                  <td>Doctor visit</td>
                  <td>Per visit</td>
                  <td>On request</td>
                </tr>
                <tr>
                  <td>Consumables &amp; medicines</td>
                  <td>As used</td>
                  <td>At actuals</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AreaLinksSection bgClass="white" />

      {/* FAQ */}
      <FaqSection
        items={FAQS.icu}
        title="ICU at home — questions answered"
      />

      <CtaSection
        title="Talk to our ICU Experts"
        paragraph="A free assessment call, with no obligation."
      />
    </>
  );
}
