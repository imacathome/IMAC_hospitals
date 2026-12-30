import React from 'react';
import { AREAS, CONTACT_INFO } from '@/data/siteData';

const BUSINESS_ID = `${CONTACT_INFO.websiteUrl}/#business`;

export default function JsonLd({
  type,
  serviceName,
  serviceDescription,
  serviceUrl,
  areaServed,
  faqItems,
  breadcrumbs
}) {
  const schemas = [];

  // The business (added once per page, by the root layout)
  if (type === 'MedicalBusiness') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'MedicalBusiness',
      '@id': BUSINESS_ID,
      name: 'IMAC AT HOME',
      logo: `${CONTACT_INFO.websiteUrl}/images/logo.png`,
      image: `${CONTACT_INFO.websiteUrl}/images/logo.png`,
      url: CONTACT_INFO.websiteUrl,
      telephone: CONTACT_INFO.phoneIntl,
      email: CONTACT_INFO.email,
      priceRange: '₹₹',
      description: 'Professional, compassionate nurses and caretakers at home across Western Mumbai, Central Mumbai, and Navi Mumbai.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'The Corporate Park, Sector 18, Sanpada, Vashi',
        addressLocality: 'Navi Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN'
      },
      areaServed: AREAS.map((name) => ({ '@type': 'Place', name })),
      medicalSpecialty: [
        'https://schema.org/Nursing',
        'https://schema.org/Geriatric',
        'https://schema.org/Physiotherapy'
      ]
    });
  }

  // Service Schema
  if (type === 'Service' && serviceName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceName,
      serviceType: serviceName,
      description: serviceDescription,
      ...(serviceUrl ? { url: serviceUrl } : {}),
      provider: { '@id': BUSINESS_ID },
      areaServed: (areaServed || AREAS).map((name) => ({ '@type': 'Place', name }))
    });
  }

  // FAQPage Schema
  if (faqItems && faqItems.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  // Breadcrumbs Schema
  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.url
      }))
    });
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
