'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './CallbackForm.css';
import { IconArrowRight } from '@/components/Icons';
import { SERVICES, AREAS } from '@/data/siteData';
import { useToast } from '@/components/Toast';
import { submitPublicLead } from '@/lib/api';
import PhoneInput from '@/components/PhoneInput';
import { DEFAULT_COUNTRY_ISO, buildFullPhone } from '@/data/countryCodes';

export default function CallbackForm({
  title = 'Request a callback',
  defaultService = SERVICES[0],
  defaultArea = AREAS[0]
}) {
  const { showToast } = useToast();
  const [fullName, setFullName] = useState('');
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [area, setArea] = useState(defaultArea);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, phone: fullPhone, error } = buildFullPhone(countryIso, mobile);
    if (!valid) {
      alert(error || 'Please enter your mobile number so our care team can call you.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      alert('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitPublicLead({
        name: fullName.trim() || 'Website Enquiry',
        phone: fullPhone,
        email: trimmedEmail,
        service,
        area,
        message: message.trim(),
        source: 'Website form',
      });
      const ref = res?.response?.ref || 'received';
      setSubmittedRef(ref);
      showToast(
        `Thank you ${fullName || 'there'}! Ref ${ref}: a care coordinator will call you regarding ${service} in ${area}.`
      );
      setFullName('');
      setMobile('');
      setEmail('');
      setMessage('');
      setTimeout(() => {
        setSubmittedRef('');
      }, 5000);
    } catch (err) {
      showToast(err.message || 'Could not submit request. Please call +91 7499 786 044.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="formcard">
      <h3>{title}</h3>
      <p>A care coordinator calls you back shortly.</p>

      <form onSubmit={handleSubmit}>
        <div className="fld">
          <label>Your name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            disabled={submitting}
          />
        </div>

        <div className="fld">
          <label>Mobile number *</label>
          <PhoneInput
            countryIso={countryIso}
            onCountryChange={setCountryIso}
            value={mobile}
            onChange={setMobile}
            required
            disabled={submitting}
          />
        </div>

        <div className="fld">
          <label>Email address *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            disabled={submitting}
          />
        </div>

        <div className="fld">
          <label>Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            disabled={submitting}
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="fld">
          <label>Area</label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            disabled={submitting}
          >
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div className="fld">
          <label>Message (optional)</label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share patient care needs, preferred timing, or questions..."
            disabled={submitting}
          />
        </div>

        <button type="submit" className="btn p" disabled={submitting}>
          {submitting
            ? 'Submitting…'
            : submittedRef
            ? `Request Received (${submittedRef})`
            : 'Request callback'}
          <IconArrowRight style={{ marginLeft: 6 }} />
        </button>

        <div className="fnote">
          By submitting you agree to be contacted. See our{' '}
          <Link href="/privacy-policy" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
            Privacy Policy
          </Link>
          .
        </div>
      </form>
    </div>
  );
}
