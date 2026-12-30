import React from 'react';
import Link from 'next/link';
import { AREAS, SERVICE_DETAILS } from '@/data/siteData';
import { getBlogPosts } from '@/data/blogData';
import { IconArrowRight } from '@/components/Icons';
import { pageMeta } from '@/lib/seo';

export const revalidate = 60;

export const metadata = {
  ...pageMeta({
    path: '/sitemap',
    title: 'Sitemap | IMAC AT HOME',
    description:
      'Complete directory of IMAC AT HOME pages including home healthcare services, coverage areas, policies, and blog articles.',
    imageKey: 'home_11',
  }),
};

export default async function SitemapPage() {
  const blogPosts = await getBlogPosts();

  const sections = [
    {
      title: 'Main Pages',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Service Areas', href: '/area' },
        { label: 'Blog & Guides', href: '/blog' },
        { label: 'Contact Us', href: '/contact-us' },
      ],
    },
    {
      title: 'Home Healthcare Services',
      links: SERVICE_DETAILS.map((s) => ({
        label: s.title,
        href: s.route,
      })),
    },
    {
      title: 'Coverage Areas',
      links: AREAS.map((area) => ({
        label: area,
        href: `/area/${area.toLowerCase().replace(/\s+/g, '-')}`,
      })),
    },
    {
      title: 'Policies & Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms-conditions' },
        { label: 'Cancellation, Refund & Payment Policy', href: '/refund-policy' },
        { label: 'Grievance Officer & Data Protection Contact', href: '/grievance' },
      ],
    },
  ];

  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="crumb">
          <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Sitemap</b>
        </div>

        <div className="head" style={{ marginBottom: 36 }}>
          <span className="eyebrow">Directory</span>
          <h1>Sitemap</h1>
          <p className="lead" style={{ marginTop: 12 }}>
            Browse all services, service areas, policies, and healthcare guides on IMAC AT HOME.
          </p>
        </div>

        <div className="grid g2">
          {sections.map((section) => (
            <div key={section.title} className="card f">
              <h2 style={{ fontSize: 20, marginBottom: 16 }}>{section.title}</h2>
              <ul className="list">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link">
                      <span>{item.label}</span>
                      <IconArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {blogPosts.length > 0 && (
          <div className="card f" style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 16 }}>
              Blog Articles ({blogPosts.length})
            </h2>
            <ul className="list">
              {blogPosts.map((post) => (
                <li key={post.id || post.slug}>
                  <Link href={`/blog/${post.slug}`} className="link">
                    <span>{post.title}</span>
                    <IconArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p style={{ marginTop: 24, fontSize: 14, color: '#6b736e' }}>
          Looking for the search-engine XML feed? View{' '}
          <a href="/sitemap.xml" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>
            sitemap.xml
          </a>
          .
        </p>
      </div>
    </section>
  );
}
