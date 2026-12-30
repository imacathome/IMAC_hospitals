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

const data = SERVICE_DETAILS[1]; // Attendant

export const metadata = {
  ...pageMeta({
    path: '/attendant',
    title: 'Caretaker & Patient Attendant at Home in Mumbai | IMAC',
    description:
      'Verified male and female caretakers at home in Western Mumbai, Central Mumbai & Navi Mumbai. 12-hour shifts & 24-hour live-in caretakers with free replacement.',
    imageKey: 'attendant_02',
    imageAlt: 'Attendant helping a patient walk at home',
  }),
  keywords: [
    'patient attendant at home mumbai',
    'elderly caretaker thane',
    'bedside attendant navi mumbai',
    '24 hours caretaker at home mumbai',
    'home attendant for senior citizens'
  ],
};

export default function AttendantPage() {
  return (
    <>
      <JsonLd
        type="Service"
        serviceName="Patient Attendant at Home"
        serviceDescription="Compassionate bedside care assistance for elderly, recovering, and bedridden patients including bathing, feeding, transfers, and companionship."
        serviceUrl="https://imacathome.co.in/attendant"
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'Attendant at Home', url: 'https://imacathome.co.in/attendant' }
        ]}
      />
      <JsonLd
        type="FAQPage"
        faqItems={FAQS.attendant}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/#services' },
          { label: 'Attendant at Home' }
        ]}
        eyebrow={data.eyebrow}
        title={data.heroH1}
        lead={data.heroLead}
        chips={data.chips}
        imageKey={data.imageKey}
      />

      {/* How an attendant helps */}
      <section className="sec white">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">What we do</span>
            <h2>{data.tasksTitle}</h2>
            <p>{data.tasksLead}</p>
          </div>

          <div className="grid g4">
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

      {/* Assessment Booking Form */}
      <section className="sec mist">
        <div className="w split">
          <div>
            <span className="eyebrow">Book now</span>
            <h2>Start with a free assessment</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Tell us about the patient’s mobility, routine, and required shift hours. Your coordinator confirms the schedule and matches a verified caretaker.
            </p>
          </div>
          <div>
            <CallbackForm
              title="Book caretaker at home"
              defaultService="Caretaker at home"
            />
          </div>
        </div>
      </section>

      {/* Mosaic */}
      <PhotoMosaic
        imageKeys={data.mosaic || []}
        eyebrow="Care in action"
        title={data.mosaicTitle || 'Caring hands for every day of the week'}
      />

      {/* Plans */}
      <PlansSection
        plans={data.plans}
      />

      {/* Steps */}
      <StepsSection
        title="From first call to first visit"
        eyebrow="How it works"
      />

      {/* Areas */}
      <AreaLinksSection bgClass="white" />

      {/* FAQ */}
      <FaqSection
        items={FAQS.attendant}
        title="Attendant at Home — questions answered"
      />

      <CtaSection
        title="Need an attendant for your loved one?"
        paragraph="Call our team now for a free consultation and find the right caregiver today."
      />
    </>
  );
}
