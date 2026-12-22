'use client';

import React, { useState } from 'react';
import './BookingBar.css';
import { IconArrowRight } from '@/components/Icons';
import { SERVICES, AREAS } from '@/data/siteData';
import { useToast } from '@/components/Toast';
import { submitPublicLead } from '@/lib/api';
import PhoneInput from '@/components/PhoneInput';
import { DEFAULT_COUNTRY_ISO, buildFullPhone } from '@/data/countryCodes';

export default function BookingBar() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [area, setArea] = useState(AREAS[0]);
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      alert('Please enter your name.');
      return;
    }

    const { valid, phone: fullPhone, error } = buildFullPhone(countryIso, phone);
    if (!valid) {
      alert(error || 'Please provide your mobile number so our coordinator can contact you.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      alert('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await submitPublicLead({
        name: trimmedName,
        phone: fullPhone,
        email: trimmedEmail,
        service,
        area,
        source: 'Website form - Home',
        message: message.trim(),
      });
      showToast(
        `Thank you ${trimmedName}! We will call you regarding ${service} in ${area}.`
      );
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      showToast(err.message || 'Could not submit request. Please call 02249345444.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="book">
      <form onSubmit={handleSubmit} className="bookbar">
        <div className="fld">
          <label>Your name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            required
            disabled={submitting}
          />
        </div>

        <div className="fld">
          <label>Mobile number *</label>
          <PhoneInput
            countryIso={countryIso}
            onCountryChange={setCountryIso}
            value={phone}
            onChange={setPhone}
            required
            disabled={submitting}
          />
        </div>

        <div className="fld">
          <label>Email *</label>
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
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Patient needs or timing..."
            disabled={submitting}
          />
        </div>

        <button type="submit" className="btn s" disabled={submitting}>
          {submitting ? 'Sending…' : 'Request callback'}
          <IconArrowRight />
        </button>
      </form>
    </div>
  );
}
