import React from 'react';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    path: '/grievance',
    title: 'Grievance Officer and Data Protection Contact | IMAC AT HOME',
    description:
      'Contact details for the IMAC AT HOME Grievance Officer and Data Protection Contact, and how we acknowledge and resolve complaints.',
    imageKey: 'home_11',
  }),
};

const GRIEVANCE_DETAILS = [
  { label: 'Grievance Officer', value: 'Mr Kshitij Naik' },
  { label: 'Designation', value: 'Founder' },
  {
    label: 'Address',
    value:
      'IMAC AT HOME, The Corporate Park, Sector 18, Sanpada, Vashi, Navi Mumbai 400705, Maharashtra',
  },
  {
    label: 'Email',
    value: 'info@imacathome.co.in',
    href: 'mailto:info@imacathome.co.in',
  },
  {
    label: 'Phone',
    value: '022 4934 5444 (Monday to Saturday, 10 am to 6 pm)',
  },
];

export default function GrievancePage() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Grievance Officer</b>
          </div>

          <h1>Grievance Officer and Data Protection Contact</h1>
          <p style={{ marginTop: 14 }}>
            If you have a complaint about our services, this website, or how we handle your personal data, please contact our Grievance Officer.
          </p>

          <div style={{ overflowX: 'auto', marginTop: 22 }}>
            <table className="t">
              <tbody>
                {GRIEVANCE_DETAILS.map((row) => (
                  <tr key={row.label}>
                    <td
                      style={{
                        width: '28%',
                        verticalAlign: 'top',
                        fontWeight: 600,
                        color: 'var(--forest)',
                        background: 'var(--mist)',
                      }}
                    >
                      {row.label}
                    </td>
                    <td style={{ verticalAlign: 'top' }}>
                      {row.href ? (
                        <a
                          href={row.href}
                          style={{ color: 'var(--teal)', textDecoration: 'underline' }}
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>How we handle complaints</h2>
          <ol
            style={{
              marginTop: 12,
              paddingLeft: 22,
              display: 'grid',
              gap: 10,
              color: '#555d58',
              fontSize: 15,
              lineHeight: 1.65,
            }}
          >
            <li>
              Write to the email above, or call, with your name, phone number, booking or invoice number (if any) and the details of your complaint.
            </li>
            <li>
              We acknowledge every complaint within <strong>48 hours</strong> and give you a reference number.
            </li>
            <li>
              We resolve it within <strong>one month</strong> of receiving it and tell you what we did.
            </li>
            <li>
              For a complaint about personal data that we do not resolve to your satisfaction, you may approach the{' '}
              <strong>Data Protection Board of India</strong>.
            </li>
          </ol>

          <p style={{ marginTop: 18 }}>
            For an urgent problem with a caregiver on duty, call 02249345444 or WhatsApp +91 74997 86044 at any time; we aim to send a replacement within 4 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
