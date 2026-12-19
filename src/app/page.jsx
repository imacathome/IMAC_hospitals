import React from 'react';
import Hero from '@/components/Hero';
import BookingBar from '@/components/BookingBar';
import ServicesGrid from '@/components/ServicesGrid';
import WhyChooseUs from '@/components/WhyChooseUs';
import PhotoMosaic from '@/components/PhotoMosaic';
import StepsSection from '@/components/StepsSection';
import CarouselSection from '@/components/CarouselSection';
import PlansSection from '@/components/PlansSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import AreaLinksSection from '@/components/AreaLinksSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { FAQS, GUIDED_PROCESS_STEPS, getImageUrl } from '@/data/siteData';
import { fetchPublicSiteData, fetchPublicTestimonials } from '@/lib/api';

export const revalidate = 60;

export const metadata = {
  title: 'IMAC At Home — Nurses & Caretakers at Home in Western Mumbai, Central Mumbai & Navi Mumbai',
  description: 'Book qualified nurses, caretakers, medical equipments, physiotherapy & home ICU setup across Western Mumbai, Central Mumbai & Navi Mumbai. 24×7 care coordination.',
  alternates: {
    canonical: 'https://imacathome.com',
  },
};

export default async function HomePage() {
  const siteData = await fetchPublicSiteData();
  const homePlans = siteData?.settings?.homePlans?.length ? siteData.settings.homePlans : undefined;
  const homeFaqs = siteData?.settings?.faqs?.home?.length ? siteData.settings.faqs.home : FAQS.home;
  const homeTestimonials = Array.isArray(siteData?.testimonials)
    ? siteData.testimonials
    : await fetchPublicTestimonials();
  const homePageDoc = Array.isArray(siteData?.pages)
    ? siteData.pages.find((p) => p.slug === '/')
    : null;
  const guidedSection = homePageDoc?.sections?.find((s) => s.id === 'sec-guided-process');
  const testimonialsSection = homePageDoc?.sections?.find((s) => s.id === 'sec-testimonials');
  const guidedSteps = siteData?.settings?.guidedProcessSteps?.length
    ? siteData.settings.guidedProcessSteps
    : GUIDED_PROCESS_STEPS;

  return (
    <>
      <JsonLd
        type="FAQPage"
        faqItems={homeFaqs}
      />

      <Hero />
      <BookingBar />
      <ServicesGrid />
      <WhyChooseUs />

      <PhotoMosaic
        imageKeys={['home_08', 'home_09', 'home_10', 'home_11', 'home_12', 'home_13']}
        eyebrow="Compassionate care, at home"
        title="Every need, under one roof"
        bgClass="mist"
      />

      <StepsSection />
      {guidedSection?.visible !== false && (
        <StepsSection
          variant="dark"
          eyebrow={guidedSection?.eyebrow || 'A simple, guided process'}
          title={guidedSection?.heading || 'How IMAC At Home Works'}
          customSteps={guidedSteps}
        />
      )}
      <CarouselSection />
      <PlansSection plans={homePlans} />
      {testimonialsSection?.visible !== false && (
        <TestimonialsSection
          testimonials={homeTestimonials}
          eyebrow={testimonialsSection?.eyebrow || 'Patient stories'}
          title={testimonialsSection?.heading || 'Happy Customers'}
          subtitle={
            testimonialsSection?.subheading ||
            'Don’t simply take our word for it — hear what families say about their experience with IMAC At Home.'
          }
        />
      )}

      {/* Area Banner & Grid */}
      <section className="sec">
        <div className="w">
          <div className="ph r217 banner">
            <img
              src={getImageUrl('home_19')}
              alt="Family enjoying evening tea at home - IMAC coverage area"
              loading="lazy"
            />
          </div>
        </div>
        <AreaLinksSection bgClass="" />
      </section>

      <FaqSection items={homeFaqs} />
      <CtaSection />
    </>
  );
}
