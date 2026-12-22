'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import './CallModal.css';
import PhoneInput from '@/components/PhoneInput';
import { IconPhone, IconX } from '@/components/Icons';
import { AREAS, CONTACT_INFO, SERVICES } from '@/data/siteData';
import { DEFAULT_COUNTRY_ISO, buildFullPhone } from '@/data/countryCodes';
import { triggerExotelCall } from '@/lib/api';
import { useToast } from '@/components/Toast';

const CallModalContext = createContext({
  openCallModal: () => {},
  closeCallModal: () => {},
});

export function CallModalProvider({ children }) {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [area, setArea] = useState(AREAS[0]);
  const [triggerLabel, setTriggerLabel] = useState('Website Call Now');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const openCallModal = (opts = {}) => {
    setService(opts.service || SERVICES[0]);
    setArea(opts.area || AREAS[0]);
    setTriggerLabel(opts.trigger || 'Website Call Now');
    setResult(null);
    setOpen(true);
  };

  const closeCallModal = () => {
    if (submitting) return;
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCallModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, submitting]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, phone: fullPhone, error } = buildFullPhone(countryIso, mobile);
    if (!valid) {
      showToast(error || 'Please enter a valid phone number.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      showToast('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await triggerExotelCall({
        name: name.trim(),
        phone: fullPhone,
        email: trimmedEmail,
        service,
        area,
        trigger: triggerLabel,
      });
      setResult(res?.response || { ref: 'saved', callTriggered: true });
      showToast(
        res?.message || 'Connecting your call now! Our care coordinator will reach you shortly.'
      );
      setName('');
      setMobile('');
      setEmail('');
    } catch (err) {
      showToast(err.message || 'Could not start call. Please dial our helpline directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const dialHref = `tel:${CONTACT_INFO.exotelRaw || CONTACT_INFO.phone}`;
  const dialLabel = CONTACT_INFO.exotelPhone || CONTACT_INFO.phoneDisplay;

  return (
    <CallModalContext.Provider value={{ openCallModal, closeCallModal }}>
      {children}

      {open && (
        <div
          className="exotel-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exotel-modal-title"
          onClick={closeCallModal}
        >
          <div
            className="exotel-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="exotel-modal-close"
              aria-label="Close call dialog"
              onClick={closeCallModal}
            >
              <IconX />
            </button>

            <span className="exotel-modal-badge">
              <IconPhone /> Instant Care Call · Exotel
            </span>

            <h3 id="exotel-modal-title">Connect with a care coordinator now</h3>
            <p className="exotel-modal-sub">
              Enter your phone number below — our system connects your call with our Mumbai care desk within seconds.
            </p>

            {result ? (
              <div className="exotel-success-box">
                <strong>
                  {result.callTriggered
                    ? 'Connecting your call now…'
                    : 'Callback request saved!'}
                </strong>
                <div style={{ marginTop: 4 }}>
                  Reference: <b>{result.ref}</b>. Please keep your phone nearby.
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="exotel-modal-form">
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
                <label>Your name (optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Patient or family member name"
                  disabled={submitting}
                />
              </div>

              <div className="exotel-modal-row2">
                <div className="fld">
                  <label>Service needed</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    disabled={submitting}
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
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
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn p full"
                disabled={submitting}
                style={{ marginTop: 4 }}
              >
                <IconPhone />
                {submitting ? 'Connecting call…' : 'Call me now'}
              </button>
            </form>

            <div className="exotel-modal-footer">
              <span>Prefer dialing directly?</span>
              <a href={dialHref} className="exotel-direct-dial">
                Dial {dialLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </CallModalContext.Provider>
  );
}

export function useCallModal() {
  return useContext(CallModalContext);
}

export function CallNowButton({
  className = 'btn p',
  service,
  area,
  trigger,
  children,
  ...rest
}) {
  const { openCallModal } = useCallModal();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openCallModal({ service, area, trigger })}
      {...rest}
    >
      {children}
    </button>
  );
}
