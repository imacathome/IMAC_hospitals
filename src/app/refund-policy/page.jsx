import React from 'react';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta({
    path: '/refund-policy',
    title: 'Cancellation, Refund and Payment Policy | IMAC AT HOME',
    description:
      'Cancellation, refund, installment, and medical equipment deposit terms for IMAC AT HOME services.',
    imageKey: 'home_11',
  }),
};

const LIST_STYLE = {
  marginTop: 10,
  paddingLeft: 22,
  display: 'grid',
  gap: 8,
  color: '#555d58',
  fontSize: 15,
  lineHeight: 1.65,
};

export default function RefundPolicyPage() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Cancellation, Refund and Payment Policy</b>
          </div>

          <h1>Cancellation, Refund and Payment Policy</h1>
          <p style={{ marginTop: 8 }}>Last updated: December 16, 2026</p>

          <h2>1. How you pay</h2>
          <ul style={LIST_STYLE}>
            <li>Payment is due as stated on your quote, proforma invoice or invoice.</li>
            <li>
              <strong>Installments:</strong> where agreed, a package may be paid in installments on the dates shown on your proforma invoice. A tax invoice is issued when the last installment is paid.
            </li>
            <li>All prices exclude GST; taxes as applicable are added.</li>
            <li>
              Pay only by bank transfer or UPI to IMAC AT HOME&apos;s account shown on our invoice, or by cheque in the name of IMAC AT HOME. We issue a receipt for every payment. Caregivers are not authorised to collect payment.
            </li>
          </ul>

          <h2>2. Cancelling before the service starts</h2>
          <p>
            You may cancel at any time before the caregiver reports for duty. We refund <strong>100%</strong> of any advance paid. We do not charge cancellation fees.
          </p>

          <h2>3. Stopping a service that has started</h2>
          <ul style={LIST_STYLE}>
            <li>
              You pay only for the days or shifts already given, including the day you stop if the shift has started.
            </li>
            <li>
              <strong>Packages:</strong> we refund the unused days. The days used are charged at the regular daily rate (without any package free days), and the balance is refunded.
            </li>
            <li>
              <strong>Visits and sessions</strong> (physiotherapy, nurse visit, doctor visit): cancel at least 2 hours before the appointment for a full refund.
            </li>
          </ul>

          <h2>4. If we fall short</h2>
          <p>
            If a caregiver does not report and we cannot send a replacement on that day, you are not charged for that day, and any amount paid for it is refunded or adjusted. If a service is deficient, tell us within 48 hours and we will put it right or refund the affected amount.
          </p>

          <h2>5. If we cancel</h2>
          <p>
            If we cannot provide the service you booked, we refund all amounts paid for the unprovided service in full.
          </p>

          <h2>6. How refunds are paid</h2>
          <p>
            Refunds are paid to the account or UPI ID the payment came from, within <strong>7 working days</strong> of our confirming the refund. Your bank may take a few more days to show it.
          </p>

          <h2>7. Medical equipment</h2>
          <p>
            Rental equipment is charged from delivery until pickup. Refundable deposits are returned within 7 working days of pickup, less charges for damage beyond normal use, which we will explain to you.
          </p>

          <h2>8. Questions and complaints</h2>
          <p>
            Call 022 4934 5444, WhatsApp +91 74997 86044, email{' '}
            <a href="mailto:info@imacathome.co.in" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              info@imacathome.co.in
            </a>
            , or contact our{' '}
            <Link href="/grievance" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
              Grievance Officer
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
