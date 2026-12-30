import React from 'react';
import '@/components/ServicesGrid/ServicesGrid.css';
import '@/components/WhyChooseUs/WhyChooseUs.css';
import InnerHero from '@/components/InnerHero';
import PhotoMosaic from '@/components/PhotoMosaic';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { IconHeart, IconStar, IconShield, IconStethoscope, IconUsers } from '@/components/Icons';
import { getImageUrl } from '@/data/siteData';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    path: '/about',
    title: 'About Us — Compassionate Home Healthcare | IMAC AT HOME',
    description:
      'Learn about IMAC AT HOME. Our mission is to make quality, dignified home healthcare accessible across Western Mumbai, Central Mumbai and Navi Mumbai.',
    imageKey: 'about_04',
    imageAlt: 'Care assessment with the family',
  }),
};

export default function AboutPage() {
  const values = [
    {
      icon: <IconHeart />,
      title: 'Mission',
      desc: 'Make quality home healthcare accessible, trustworthy and dignified.'
    },
    {
      icon: <IconStar />,
      title: 'Vision',
      desc: 'Be the most dependable home-care partner for families in the region.'
    },
    {
      icon: <IconShield />,
      title: 'Values',
      desc: 'Compassion, reliability and transparency in everything we do.'
    }
  ];

  const standards = [
    {
      icon: <IconShield />,
      title: 'Verification',
      desc: 'Checks before every placement.'
    },
    {
      icon: <IconStethoscope />,
      title: 'Training',
      desc: 'Caregivers trained for home settings.'
    },
    {
      icon: <IconUsers />,
      title: 'Coordinator',
      desc: 'One accountable contact.'
    },
    {
      icon: <IconHeart />,
      title: 'Replacement',
      desc: 'If you are not satisfied.'
    }
  ];

  return (
    <>
      <JsonLd
        breadcrumbs={[
          { name: 'Home', url: 'https://imacathome.co.in' },
          { name: 'About us', url: 'https://imacathome.co.in/about' }
        ]}
      />

      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About us' }
        ]}
        eyebrow="About IMAC AT HOME"
        title="Care that comes home"
        lead="IMAC AT HOME brings professional, compassionate healthcare to families in the comfort of their own homes — with verified caregivers, transparent pricing and a coordinator who stays accountable."
        imageKey="about_01"
      />

      {/* Mission / Vision / Values */}
      <section className="sec white">
        <div className="w">
          <div className="grid g3">
            {values.map((v, i) => (
              <div key={i} className="card f">
                <div className="ib">
                  {v.icon}
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Our team</span>
            <h2>Coordinated care led by clinicians</h2>
          </div>

          <div className="two">
            <div className="card">
              <div className="ph r169">
                <img
                  src={getImageUrl('about_02')}
                  alt="IMAC AT HOME care team"
                  loading="lazy"
                />
              </div>
              <div className="body">
                <h3>Verified Clinical &amp; Caregiving Team</h3>
                <p>Registered nurses, trained caretakers, and physiotherapists supervised by our care managers.</p>
              </div>
            </div>

            <div className="card">
              <div className="ph r169">
                <img
                  src={getImageUrl('about_03')}
                  alt="Care team planning patient recovery"
                  loading="lazy"
                />
              </div>
              <div className="body">
                <h3>Structured Care Planning</h3>
                <p>Every placement is planned around your doctor’s advice with clear daily coordination.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Mosaic */}
      <PhotoMosaic
        imageKeys={['about_04', 'about_05', 'about_06', 'about_07', 'about_08', 'about_09']}
        eyebrow="The people behind IMAC"
        title="Caregivers, nurses and doctors who care"
        bgClass="white"
      />

      {/* Our Standards */}
      <section className="sec mist">
        <div className="w">
          <div className="head c">
            <span className="eyebrow">Our standards</span>
            <h2>What you can expect from us</h2>
          </div>

          <div className="grid g4">
            {standards.map((s, i) => (
              <div key={i} className="card f">
                <div className="ib">
                  {s.icon}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Let’s care for your family"
        paragraph="Speak to our care coordinators today for a free assessment and personalised care plan."
      />
    </>
  );
}
