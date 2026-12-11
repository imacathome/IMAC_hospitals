import React from 'react';
import Link from 'next/link';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import { IconPhone, IconChat, IconMail, IconClock } from '@/components/Icons';
import { CONTACT_INFO, getImageUrl } from '@/data/siteData';

export const metadata = {
  title: 'Contact Us — 24×7 Care Coordination | IMAC At Home',
  description: 'Contact IMAC At Home for patient care assessments in Western Mumbai, Central Mumbai & Navi Mumbai. Call, WhatsApp, or request an instant callback.',
  alternates: {
    canonical: 'https://imacathome.com/contact',
  },
};

export default function ContactPage() {
  const contactCards = [
    {
      icon: <IconPhone />,
      title: 'Call us',
      desc: 'Speak to a coordinator',
      href: `tel:${CONTACT_INFO.phone}`
    },
    {
      icon: <IconChat />,
      title: 'WhatsApp',
      desc: 'Chat with our team',
      href: `https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20IMAC%20Care%20Coordinator`
    },
    {
      icon: <IconMail />,
      title: 'Email',
      desc: 'Write to us anytime',
      href: `mailto:${CONTACT_INFO.email}`
    },
    {
      icon: <IconClock />,
      title: 'Hours',
      desc: 'Helpline timings shared on call',
      href: null
    }
  ];

  return (
    <>
      <InnerHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact us' }
        ]}
        eyebrow="Contact us"
        title="Talk to a care coordinator — we respond fast"
        lead="Call, WhatsApp or request a callback. Every enquiry starts with a free assessment."
        customRight={
          <CallbackForm
            title="Request a callback"
            defaultService="Nursing at home"
          />
        }
      />

      {/* 4 Contact Cards */}
      <section className="sec white">
        <div className="w">
          <div className="grid g4">
            {contactCards.map((card, i) => (
              <div key={i} className="card f">
                <div className="ib">
                  {card.icon}
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                {card.href && (
                  <a
                    href={card.href}
                    className="link"
                    style={{ marginTop: 12 }}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    Connect now →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Split */}
      <section className="sec mist">
        <div className="w split">
          <div className="ph r43">
            <img
              src={getImageUrl('fam1', 800)}
              alt="Family care at home"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Service area</span>
            <h2>Covering Mumbai Metropolitan Region</h2>
            <p className="lead" style={{ margin: '14px 0 20px' }}>
              Western Mumbai · Central Mumbai · Navi Mumbai
            </p>
            <Link href="/area" className="btn s">
              View local coverage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
