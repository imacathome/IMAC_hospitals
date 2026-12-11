import React from 'react';
import { CONTACT_INFO } from '@/data/siteData';

export default function JsonLd({
  type = 'MedicalBusiness',
  serviceName,
  serviceDescription,
  faqItems,
  breadcrumbs
}) {
  const schemas = [];

  // Organization & Local Medical Business Schema
  if (type === 'MedicalBusiness') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': ['MedicalBusiness', 'HomeHealthService'],
      name: 'IMAC At Home',
      image: `${CONTACT_INFO.websiteUrl}/images/logo.png`,
      url: CONTACT_INFO.websiteUrl,
      telephone: CONTACT_INFO.phone,
      priceRange: '₹₹',
      description: 'Professional, compassionate nurses and caretakers at home across Western Mumbai, Central Mumbai, and Navi Mumbai.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN'
      },
      areaServed: [
        { '@type': 'City', name: 'Western Mumbai' },
        { '@type': 'City', name: 'Central Mumbai' },
        { '@type': 'City', name: 'Navi Mumbai' }
      ],
      medicalSpecialty: [
        'Nursing',
        'ElderlyCare',
        'CriticalCare',
        'PostOperativeCare',
        'PalliativeCare'
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '00:00',
        closes: '23:59'
      }
    });
  }

  // Service Schema
  if (type === 'Service' && serviceName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'MedicalProcedure',
      name: serviceName,
      description: serviceDescription,
      provider: {
        '@type': 'MedicalBusiness',
        name: 'IMAC At Home',
        telephone: CONTACT_INFO.phone
      },
      areaServed: 'Mumbai Metropolitan Region'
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
