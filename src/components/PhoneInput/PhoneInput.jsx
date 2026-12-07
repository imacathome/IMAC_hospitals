'use client';

import React from 'react';
import './PhoneInput.css';
import { COUNTRY_CODES, getCountryByIso } from '@/data/countryCodes';
import { IconChevronDown } from '@/components/Icons';

export default function PhoneInput({
  countryIso = 'IN',
  onCountryChange,
  value = '',
  onChange,
  required = false,
  disabled = false,
  placeholder,
}) {
  const selectedCountry = getCountryByIso(countryIso);
  const inputPlaceholder = placeholder || selectedCountry.placeholder || 'Mobile number';

  return (
    <div className="phone-input-wrap">
      <div className={`phone-cc ${disabled ? 'disabled' : ''}`}>
        <span className="phone-cc-display" aria-hidden="true">
          <span className="phone-cc-flag">{selectedCountry.flag}</span>
          <span>{selectedCountry.dialCode}</span>
          <IconChevronDown className="i phone-cc-chevron" />
        </span>
        <select
          className="phone-cc-select"
          aria-label="Country code"
          value={selectedCountry.iso}
          onChange={(e) => onCountryChange?.(e.target.value)}
          disabled={disabled}
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.flag} {c.name} ({c.dialCode})
            </option>
          ))}
        </select>
      </div>

      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        className="phone-number-input"
        required={required}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={inputPlaceholder}
        disabled={disabled}
      />
    </div>
  );
}
