import React from 'react';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import PhotoMosaic from '@/components/PhotoMosaic';
import PlansSection from '@/components/PlansSection';
import StepsSection from '@/components/StepsSection';
import AreaLinksSection from '@/components/AreaLinksSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { getIcon } from '@/components/Icons';
import { SERVICE_DETAILS, FAQS } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

const data = SERVICE_DETAILS[0]; // Nursing

export const metadata = {
  ...pageMeta({
    path: '/nursing',
    title: 'Nursing at Home in Mumbai — Verified Nurses 24×7 | IMAC',
    description:
      'Qualified, trained nurses at home for injections, IV drip, wound dressing, catheter care & post-surgery recovery in Mumbai & Navi Mumbai.',
    imageKey: 'nursing_02',
    imageAlt: 'IV drip at home',
  }),
  keywords: [
    'nurse at home mumbai',
    'home nursing services thane',
    'iv injection nurse at home',
    'post surgery nurse mumbai',
    'wound care nurse at home',
    '24 hours nursing at home mumbai'
  ],
};

export default function NursingPage() {
  return (
    <>
      <JsonLd
        type="Service"
        serviceName="Nursing at Home"
        serviceDescription="Professional clinical nursing at home including IV administration, wound dressing, vitals monitoring, catheter care, and post-operative recovery."
        serviceUrl="https://imacathome.co.in/nursing"
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'Nursing at Home', url: 'https://imacathome.co.in/nursing' }
        ]}
      />
      <JsonLd
        type="FAQPage"
        faqItems={FAQS.nursing}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/#services' },
          { label: 'Nursing at Home' }
        ]}
        eyebrow={data.eyebrow}
        title={data.heroH1}
        lead={data.heroLead}
        chips={data.chips}
        imageKey={data.imageKey}
      />

      {/* What Our Nurses Do */}
      <section className="sec white">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">What we do</span>
            <h2>{data.tasksTitle}</h2>
            <p>{data.tasksLead}</p>
          </div>

          <div className="grid g3">
            {data.tasks?.map((task, idx) => (
              <div key={idx} className="card f">
                <div className="ib">
                  {getIcon(task.icon)}
                </div>
                <h3>{task.title}</h3>
                <p>{task.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Booking Form Section */}
      <section className="sec mist">
        <div className="w split">
          <div>
            <span className="eyebrow">Book now</span>
            <h2>Start with a free assessment</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Tell us a little about the patient. A care coordinator calls you back, confirms the clinical plan, shifts, and matches a verified nurse.
            </p>
          </div>
          <div>
            <CallbackForm
              title="Book nursing at home"
              defaultService="Nursing at home"
            />
          </div>
        </div>
      </section>

      {/* Photo Mosaic */}
      <PhotoMosaic
        imageKeys={data.mosaic || []}
        eyebrow="Care in action"
        title={data.mosaicTitle || 'Skilled nursing in the comfort of home'}
      />

      {/* Care Plans */}
      <PlansSection
        plans={data.plans}
      />

      {/* Steps */}
      <StepsSection
        title="From first call to first visit"
        eyebrow="How it works"
      />

      {/* Coverage Areas */}
      <AreaLinksSection bgClass="white" />

      {/* FAQ */}
      <FaqSection
        items={FAQS.nursing}
        title="Nursing at Home — questions answered"
      />

      <CtaSection
        title="Need a nurse at home today?"
        paragraph="Call our coordinator now to discuss shift requirements and get an instant quote."
      />
    </>
  );
}
