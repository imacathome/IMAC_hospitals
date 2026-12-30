import React from 'react';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    path: '/terms-conditions',
    title: 'Terms & Conditions | IMAC AT HOME',
    description:
      'Terms of Use and conditions governing home healthcare, nursing, caregiver, physiotherapy, and medical equipment rental services provided by IMAC AT HOME.',
    imageKey: 'home_11',
  }),
};

export default function TermsConditionsPage() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Terms &amp; Conditions</b>
          </div>

          <h1>Terms &amp; Conditions</h1>
          <p style={{ marginTop: 8 }}>Last updated: December 16, 2026</p>

          <p style={{ marginTop: 18 }}>
            These terms apply when you use www.imacathome.co.in or book services from IMAC AT HOME, a sole proprietorship of Mr Kshitij Naik, The Corporate Park, Sector 18, Sanpada, Vashi, Navi Mumbai 400705, Maharashtra. By using the website or booking a service, you agree to these terms.
          </p>

          <h2>1. Our services</h2>
          <p>
            We arrange trained nurses, caregivers, attendants, baby carers, physiotherapists, doctor visits and medical equipment at home in Mumbai and Navi Mumbai. Each booking is confirmed by a quote or proforma invoice that states the service, duration, price and payment terms; that document, these terms and our{' '}
            <Link href="/refund-policy" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              Cancellation, Refund and Payment Policy
            </Link>{' '}
            together form our agreement with you.
          </p>

          <h2>2. Not an emergency service</h2>
          <p>
            IMAC AT HOME is not an emergency or ambulance service. In an emergency call 108 or 112, or go to the nearest hospital. See our Medical Disclaimer.
          </p>

          <h2>3. Your responsibilities</h2>
          <ul
            style={{
              marginTop: 10,
              paddingLeft: 22,
              display: 'grid',
              gap: 8,
              color: '#555d58',
              fontSize: 15,
              lineHeight: 1.65,
            }}
          >
            <li>
              You must be 18 or older to book, and give accurate information about the patient&apos;s condition, medicines and needs. Care plans depend on it.
            </li>
            <li>
              Provide a safe place of work, basic facilities for the caregiver (drinking water, access to a washroom, a place to rest on long shifts) and treat our staff with respect.
            </li>
            <li>
              Do not ask caregivers to do work outside the agreed care plan, such as household chores beyond the patient&apos;s needs, or to give medicines or procedures they are not qualified for.
            </li>
            <li>
              Pay only to IMAC AT HOME&apos;s bank account or UPI code shown on our invoices. Caregivers are not authorised to collect payment.
            </li>
            <li>
              Do not hire a caregiver we introduced directly, outside IMAC AT HOME, during the service or for 6 months after it, without our written consent.
            </li>
          </ul>

          <h2>4. Prices</h2>
          <p>
            Prices on the website are in Indian Rupees and exclude GST unless stated; taxes as applicable are added. Prices and packages may change, but the price on your confirmed quote or proforma invoice applies to that booking.
          </p>

          <h2>5. Replacements and service standards</h2>
          <p>
            If a caregiver is absent or you are unhappy with them, tell us; we will try to send a replacement within 4 hours. Shift timings, duties and the caregiver category (for example GNM nurse or attendant) are as stated on your booking.
          </p>

          <h2>6. Use of the website</h2>
          <p>
            Content on this website, including text, images, logos and designs, belongs to IMAC AT HOME or its licensors. You may view it for personal use but may not copy or reuse it commercially without permission. Do not misuse the website, try to break its security, or submit false information.
          </p>

          <h2>7. Information on the website</h2>
          <p>
            Articles and guides on this website are general information, not medical advice for any person. Always follow your doctor&apos;s advice.
          </p>

          <h2>8. Liability</h2>
          <p>
            We take reasonable care in selecting, verifying and supervising caregivers. To the extent the law allows, our liability for any claim about a booking is limited to the amount you paid for that booking, and we are not liable for indirect loss. Nothing in these terms limits liability that cannot be limited by law, including your rights under the Consumer Protection Act, 2019.
          </p>

          <h2>9. Privacy</h2>
          <p>
            Our{' '}
            <Link href="/privacy-policy" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              Privacy Policy
            </Link>{' '}
            explains how we use your personal data.
          </p>

          <h2>10. Law and disputes</h2>
          <p>
            These terms are governed by the laws of India. Please first contact our{' '}
            <Link href="/grievance" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              Grievance Officer
            </Link>
            . Subject to your rights to approach a consumer commission, the courts at Navi Mumbai have jurisdiction.
          </p>

          <h2>11. Changes</h2>
          <p>
            We may update these terms; the version on this page with its date applies.
          </p>
        </div>
      </div>
    </section>
  );
}
