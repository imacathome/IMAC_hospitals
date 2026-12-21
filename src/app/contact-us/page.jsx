import React from 'react';
import Link from 'next/link';
import InnerHero from '@/components/InnerHero';
import CallbackForm from '@/components/CallbackForm';
import { IconPhone, IconChat, IconMail, IconClock, IconPin } from '@/components/Icons';
import { CallNowButton } from '@/components/CallModal';
import { CONTACT_INFO, getImageUrl } from '@/data/siteData';

export const metadata = {
  title: 'Contact Us — 24×7 Care Coordination | IMAC At Home',
  description: 'Contact IMAC At Home for patient care assessments in Western Mumbai, Central Mumbai & Navi Mumbai. Call, WhatsApp, or request an instant callback.',
  alternates: {
    canonical: 'https://imacathome.com/contact-us',
  },
};

export default function ContactPage() {
  const contactCards = [
    {
      icon: <IconPhone />,
      title: 'Call us',
      desc: 'Speak to a coordinator',
      isCallModal: true,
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
      desc: 'Monday to Saturday, 10 am to 6 pm. Care helpline on WhatsApp at all times.',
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
                {card.isCallModal ? (
                  <CallNowButton
                    className="link"
                    style={{ marginTop: 12, background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}
                    trigger="Contact Page Call Card"
                  >
                    Connect now →
                  </CallNowButton>
                ) : card.href ? (
                  <a
                    href={card.href}
                    className="link"
                    style={{ marginTop: 12 }}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    Connect now →
                  </a>
                ) : null}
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
              src={getImageUrl('contact_01')}
              alt="Booking home care on WhatsApp with IMAC At Home"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Service area</span>
            <h2>Covering Mumbai Metropolitan Region</h2>

            <p className="lead" style={{ margin: '14px 0 18px' }}>
              Western Mumbai · Central Mumbai · Navi Mumbai
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                marginBottom: 22,
                color: '#4a504c',
                fontSize: 15.5,
                lineHeight: 1.55,
              }}
            >
              <IconPin style={{ color: 'var(--turq)', flexShrink: 0, marginTop: 3 }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--forest)' }}>
                  IMAC AT HOME
                </div>
                <div>
                  The Corporate Park, Sanpada, Sector 18, Vashi, Navi Mumbai, Maharashtra 400703
                </div>
              </div>
            </div>

            <Link href="/area" className="btn s">
              View local coverage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
