import React from 'react';
import Link from 'next/link';
import './MobileActionBar.css';
import { IconPhone, IconChat } from '@/components/Icons';
import { CONTACT_INFO } from '@/data/siteData';

export default function MobileActionBar() {
  return (
    <div className="mbar">
      <a href={`tel:${CONTACT_INFO.phone}`} className="btn p">
        <IconPhone /> Call
      </a>
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20IMAC%20Care%20Coordinator`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn t"
      >
        <IconChat /> WhatsApp
      </a>
      {/* <Link href="/contact-us" className="btn s">
        Callback
      </Link> */}
    </div>
  );
}
