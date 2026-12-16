import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | IMAC At Home',
  description:
    'Privacy Policy for IMAC At Home explaining what personal data we collect, why we collect it, how we protect it, and your rights under Indian data protection law.',
  alternates: {
    canonical: 'https://imacathome.com/privacy-policy',
  },
};

const DATA_COLLECTED_ROWS = [
  {
    who: 'Families and patients',
    data: "Name, phone, WhatsApp number, email, address and area; the patient's name, age, gender and relationship to you; health details you share (condition, diagnosis, doctor's advice, prescriptions, reports, mobility and care needs); care notes and vital signs recorded during service; feedback and complaints.",
  },
  {
    who: 'Billing',
    data: 'Billing name and address, GSTIN if any, invoices, payments and UTR or transaction references. We do not store card or UPI PINs; payments go through banks and payment providers.',
  },
  {
    who: 'Caregivers and job applicants',
    data: 'Name, contact details, photo, CV, qualifications, council registration (for example Maharashtra Nursing Council), identity and address proof (Aadhaar kept masked except as the law permits), bank details for payment, references, background-verification results, attendance and performance records.',
  },
  {
    who: 'Website visitors',
    data: 'Pages visited, device and browser, approximate location, how you reached us (for example a Google or WhatsApp ad), and cookies as described in our Cookie Policy.',
  },
  {
    who: 'Calls and chats',
    data: 'Call records and, where you are told at the start, call recordings; WhatsApp and email messages with us.',
  },
];

const PURPOSE_BASIS_ROWS = [
  {
    purpose: 'Answering your enquiry, assessing care needs and giving a quote',
    basis: 'Your consent when you submit a form, call or message us',
  },
  {
    purpose: 'Matching and sending a caregiver; planning and supervising care; replacements',
    basis: 'Your consent, and the service you asked for',
  },
  {
    purpose: 'Billing, receipts, installments and collections',
    basis: 'Your consent, and compliance with tax law',
  },
  {
    purpose: 'Quality checks, feedback, complaints and safety',
    basis: 'Your consent; a medical emergency or threat to health, where it arises',
  },
  {
    purpose: 'Recruiting, verifying and paying caregivers',
    basis: "The applicant's or caregiver's consent; compliance with law",
  },
  {
    purpose: 'Service messages (shift details, reminders, invoices)',
    basis: 'Your consent',
  },
  {
    purpose: 'Offers and marketing messages',
    basis: 'Your separate consent, which you can withdraw at any time',
  },
  {
    purpose: 'Meeting legal duties and responding to lawful requests',
    basis: 'Compliance with law, court orders or directions of authorities',
  },
];

const RETENTION_ROWS = [
  {
    data: 'Enquiries that did not become a booking',
    keptFor: '12 months from the last contact',
  },
  {
    data: 'Care records of patients',
    keptFor: '3 years after the last service, or longer if a law or a dispute requires',
  },
  {
    data: 'Invoices, payments and tax records',
    keptFor: 'For the periods required by GST and income-tax law',
  },
  {
    data: 'Job applicants not selected',
    keptFor: '12 months from the application',
  },
  {
    data: 'Caregiver records',
    keptFor: '3 years after the engagement ends, or longer if law requires',
  },
  {
    data: 'Call recordings',
    keptFor: '90 days, unless needed for a complaint',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Privacy Policy</b>
          </div>

          <h1>Privacy Policy</h1>
          <p style={{ marginTop: 8 }}>Last updated: December 16, 2026</p>

          <p style={{ marginTop: 18 }}>
            IMAC at Home (&ldquo;IMAC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) provides nurses, caregivers, attendants, baby care, physiotherapy, doctor visits and medical equipment at home in Mumbai and Navi Mumbai. This policy explains what personal data we collect, why, how we protect it, and the rights you have. It applies to our website www.imacathome.co.in, our phone and WhatsApp lines, our forms, and the care services we provide.
          </p>
          <p style={{ marginTop: 12 }}>
            We follow the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (&ldquo;DPDP law&rdquo;), and the Information Technology Act, 2000 with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.
          </p>

          <h2>1. Who is responsible for your data</h2>
          <p>
            IMAC at Home is a sole proprietorship of Mr Kshitij Naik (GSTIN 27DJTPN6283F1ZI), Office No. 1008, 10th Floor, The Corporate Park, Sector 18, Sanpada, Vashi, Navi Mumbai 400705, Maharashtra. Under DPDP law we are the <strong>Data Fiduciary</strong> for the personal data described here. You can reach us about your data at{' '}
            <a href="mailto:privacy@imacathome.co.in" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              privacy@imacathome.co.in
            </a>{' '}
            or through our Grievance Officer (section 11).
          </p>

          <h2>2. What we collect</h2>
          <div style={{ overflowX: 'auto', marginTop: 12 }}>
            <table className="t">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Who</th>
                  <th>Data we collect</th>
                </tr>
              </thead>
              <tbody>
                {DATA_COLLECTED_ROWS.map((row) => (
                  <tr key={row.who}>
                    <td style={{ verticalAlign: 'top', fontWeight: 600, color: 'var(--forest)' }}>{row.who}</td>
                    <td style={{ verticalAlign: 'top' }}>{row.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 14 }}>
            Health information, financial information and passwords are <strong>sensitive personal data</strong> under the IT Act rules. We collect them only for the purposes below and protect them with extra care.
          </p>

          <h2>3. Why we use it, and on what basis</h2>
          <div style={{ overflowX: 'auto', marginTop: 12 }}>
            <table className="t">
              <thead>
                <tr>
                  <th style={{ width: '52%' }}>Purpose</th>
                  <th>Basis under DPDP law</th>
                </tr>
              </thead>
              <tbody>
                {PURPOSE_BASIS_ROWS.map((row) => (
                  <tr key={row.purpose}>
                    <td style={{ verticalAlign: 'top' }}>{row.purpose}</td>
                    <td style={{ verticalAlign: 'top' }}>{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>4. Consent and withdrawing it</h2>
          <p>
            Before we collect your data we show a short notice explaining what we collect and why, and ask for your consent. You can withdraw consent at any time, as easily as you gave it: email{' '}
            <a href="mailto:privacy@imacathome.co.in" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              privacy@imacathome.co.in
            </a>
            , WhatsApp +91 74997 86044 or tell your care manager. Withdrawing consent stops further use but does not affect what we did before. If you withdraw consent needed for care, we may not be able to continue the service.
          </p>

          <h2>5. Children and people who cannot consent</h2>
          <p>
            For baby care and for patients below 18, we collect the child&apos;s data only from a parent or lawful guardian, with the parent&apos;s or guardian&apos;s consent. For a patient who cannot decide for themselves, we act on the consent of their lawful guardian or the family member responsible for their care. We do not track children for advertising or send them targeted advertising.
          </p>

          <h2>6. Who we share it with</h2>
          <p>We share only what each party needs:</p>
          <ul style={{ marginTop: 10, paddingLeft: 22, display: 'grid', gap: 8, color: '#555d58', fontSize: 15 }}>
            <li>
              <strong>The caregiver assigned to you</strong> and your care manager, to provide and supervise care.
            </li>
            <li>
              <strong>Doctors, physiotherapists and medical-equipment partners</strong> we arrange for you.
            </li>
            <li>
              <strong>Service providers</strong> who work for us under contract: cloud hosting, our CRM and accounting software (Odoo), WhatsApp Business, telephony (Exotel), email, payment providers and banks, background-verification agencies.
            </li>
            <li>
              <strong>Authorities</strong>, where the law requires or to protect someone&apos;s life or health.
            </li>
          </ul>
          <p style={{ marginTop: 12 }}>
            We do not sell your personal data. Our service providers process data only on our instructions and must keep it secure and confidential.
          </p>

          <h2>7. How we protect it</h2>
          <p>
            We use reasonable security practices, including access limited to staff who need it, unique logins, encryption in transit, backups, masked identity numbers, confidentiality undertakings from staff and caregivers, and contracts with service providers. If a personal data breach occurs, we will inform the people affected and the Data Protection Board of India as DPDP law requires, and take steps to limit harm.
          </p>

          <h2>8. How long we keep it</h2>
          <div style={{ overflowX: 'auto', marginTop: 12 }}>
            <table className="t">
              <thead>
                <tr>
                  <th style={{ width: '42%' }}>Data</th>
                  <th>Kept for</th>
                </tr>
              </thead>
              <tbody>
                {RETENTION_ROWS.map((row) => (
                  <tr key={row.data}>
                    <td style={{ verticalAlign: 'top', fontWeight: 500, color: 'var(--forest)' }}>{row.data}</td>
                    <td style={{ verticalAlign: 'top' }}>{row.keptFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 14 }}>
            After these periods we delete or anonymise the data. Where DPDP law requires, we will tell you before deleting data that you have not used for a long time.
          </p>

          <h2>9. Your rights</h2>
          <p>As a Data Principal you have the right to:</p>
          <ul style={{ marginTop: 10, paddingLeft: 22, display: 'grid', gap: 8, color: '#555d58', fontSize: 15 }}>
            <li>
              <strong>Access:</strong> get a summary of your personal data we process and who we have shared it with.
            </li>
            <li>
              <strong>Correction and updating:</strong> have inaccurate or incomplete data corrected or completed.
            </li>
            <li>
              <strong>Erasure:</strong> have data deleted when it is no longer needed for the purpose or required by law.
            </li>
            <li>
              <strong>Withdraw consent</strong> at any time (section 4).
            </li>
            <li>
              <strong>Grievance redressal:</strong> complain to our Grievance Officer (section 11).
            </li>
            <li>
              <strong>Nominate</strong> a person to exercise your rights if you die or become unable to do so.
            </li>
          </ul>
          <p style={{ marginTop: 12 }}>
            To use these rights, email{' '}
            <a href="mailto:privacy@imacathome.co.in" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              privacy@imacathome.co.in
            </a>{' '}
            with your name, phone number and request. We may ask you to confirm your identity.
          </p>

          <h2>10. Cookies and advertising</h2>
          <p>
            Our website uses essential cookies and, with your permission, analytics and advertising cookies (Google Analytics, Google Ads and social media ads). See our Cookie Policy for details and to change your choice.
          </p>

          <h2>11. Grievance Officer</h2>
          <p>
            Mr Kshitij Naik, Founder, IMAC at Home, Office No. 1008, 10th Floor, The Corporate Park, Sector 18, Sanpada, Vashi, Navi Mumbai 400705, Maharashtra. Email:{' '}
            <a href="mailto:privacy@imacathome.co.in" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              privacy@imacathome.co.in
            </a>
            . Phone: 022 4934 5444 (Monday to Saturday, 10 am to 6 pm).
          </p>
          <p style={{ marginTop: 10 }}>
            We acknowledge grievances within 48 hours and resolve them within one month. If you are not satisfied with our response, you may complain to the Data Protection Board of India.
          </p>

          <h2>12. Changes to this policy</h2>
          <p>
            We may update this policy. The latest version is always on this page with its date. If we make a significant change, we will tell you by email, SMS or WhatsApp before it applies to you.
          </p>
        </div>
      </div>
    </section>
  );
}
