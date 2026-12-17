import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Footer.css';
import { CONTACT_INFO, AREAS, SERVICE_DETAILS } from '@/data/siteData';

export default function Footer() {
  return (
    <footer>
      <div className="w foot-grid">
        {/* Brand */}
        <div>
          <div className="plate">
            <Image
              src="/images/logo.png"
              alt="IMAC At Home"
              width={140}
              height={50}
              style={{ height: 50, width: 'auto' }}
            />
          </div>
          <p style={{ fontSize: '14.5px', color: '#b8cabf', lineHeight: 1.6, marginBottom: 16 }}>
            Professional, compassionate home healthcare across Mumbai Metropolitan Region. Verified nurses, attendants, ICU setups, and medical equipment rental.
          </p>
          <div style={{ fontSize: '13px', color: '#a0b5a8', lineHeight: 1.8 }}>
            <p><strong>Care Helpline:</strong> {CONTACT_INFO.phoneDisplay}</p>
            <p><strong>Email:</strong> {CONTACT_INFO.email}</p>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4>Services</h4>
          {SERVICE_DETAILS.map((service) => (
            <Link key={service.id} href={service.route}>
              {service.title}
            </Link>
          ))}
        </div>

        {/* Areas */}
        <div>
          <h4>Areas</h4>
          {AREAS.map((area) => (
            <Link key={area} href={`/area/${area.toLowerCase().replace(/\s+/g, '-')}`}>
              {area}
            </Link>
          ))}
        </div>

        {/* Company */}
        <div>
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/blog">Blog &amp; Guides</Link>
          <Link href="/grievance">Grievance</Link>
          <Link href="/contact-us">Contact us</Link>
          <Link href="/terms-conditions">Terms &amp; Conditions</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/sitemap">Sitemap</Link>
          <Link href="/refund-policy">Cancellation &amp; Refund Policy</Link>
        </div>
      </div>

      <div className="w fb">
        <span>© {new Date().getFullYear()} IMAC at Home, an initiative by Tipon Trade and Hospitality LLP</span>
        <span>Mumbai Metropolitan Region · Western Mumbai · Central Mumbai · Navi Mumbai</span>
      </div>

      <div className="disc">
        Medical disclaimer: IMAC services follow the treating doctor’s advice and are not an emergency service. In an emergency call 108 / 112.
      </div>
    </footer>
  );
}
