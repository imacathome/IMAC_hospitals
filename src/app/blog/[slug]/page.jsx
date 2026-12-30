import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import BlogTableOfContents from '@/components/BlogTableOfContents';
import BlogTable from '@/components/BlogTable';
import BlogAuthorBio from '@/components/BlogAuthorBio';
import BlogShareBar from '@/components/BlogShareBar';
import BlogCard from '@/components/BlogCard';
import CtaSection from '@/components/CtaSection';
import { IconClock, IconCheck, IconShield, IconPhone } from '@/components/Icons';
import { getBlogPostBySlug, getBlogPosts, getRelatedPosts } from '@/data/blogData';
import { addServiceLinks } from './serviceLinks';
import './singleBlog.css';

// Dates from the CMS can be plain text ("November 20, 2026"); search engines need 2026-11-20
function toIsoDay(value) {
  if (!value) return undefined;
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const d = new Date(`${value} UTC`);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

function renderInlineMarkdown(text = '') {
  const str = String(text || '');
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = str.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const safeHref = /^(https?:\/\/|\/|tel:|mailto:)/i.test(href.trim()) ? href.trim() : '#';
      const isExternal = /^https?:\/\//i.test(safeHref);
      return (
        <a
          key={idx}
          href={safeHref}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {label}
        </a>
      );
    }
    return part;
  });
}

export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found | IMAC AT HOME' };
  }

  const postUrl = `https://imacathome.co.in/blog/${slug}`;
  const rawTitle = post.metaT || `${post.title} | IMAC AT HOME Care Guide`;
  const metaTitle = rawTitle.replace(/\s*\|\s*IMAC(?: AT HOME)?\s*$/i, '');
  const metaDescription = post.metaD || post.excerpt;

  return {
    title: `${metaTitle} | IMAC AT HOME`,
    description: metaDescription,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: postUrl,
      type: 'article',
      publishedTime: toIsoDay(post.isoDate || post.publishDate),
      modifiedTime: toIsoDay(post.updatedDate),
      authors: [post.author?.name],
      ...(post.coverImage
        ? {
          images: [
            {
              url: post.coverImage,
              width: 1200,
              height: 630,
              alt: post.coverImageAlt || post.title,
            },
          ],
        }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  };
}

export default async function SingleBlogPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(slug, 3);
  const articleUrl = `https://imacathome.co.in/blog/${slug}`;
  const contentSections = addServiceLinks(slug, post.contentSections);

  // Structured Data Schema (BlogPosting & BreadcrumbList)
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    ...(post.coverImage ? { image: post.coverImage } : {}),
    datePublished: toIsoDay(post.isoDate || post.publishDate),
    dateModified: toIsoDay(post.updatedDate || post.isoDate || post.publishDate),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Person',
      name: post.author?.name,
      jobTitle: post.author?.role,
    },
    publisher: {
      '@type': 'Organization',
      name: 'IMAC AT HOME',
      logo: {
        '@type': 'ImageObject',
        url: 'https://imacathome.co.in/images/logo.png',
      },
    },
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://imacathome.co.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://imacathome.co.in/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      <article className="single-blog-article">
        {/* Article Header & Hero */}
        <header className="single-blog-header">
          <div className="w blog-narrow">
            {/* Breadcrumb Navigation */}
            <div className="crumb">
              <Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/blog">Blog</Link> &nbsp;/&nbsp; <b>{post.title}</b>
            </div>

            <div className="single-blog-badge-row">
              <span className="blog-pill">{post.category}</span>
              <span className="blog-read-time">
                <IconClock />
                {post.readTime}
              </span>
            </div>

            <h1 className="single-blog-h1">{post.title}</h1>

            {post.subtitle && (
              <p className="single-blog-subtitle">{post.subtitle}</p>
            )}

            {/* Author Bar */}
            <div className="single-blog-author-strip">
              <div className="single-blog-author-meta">
                {post.author?.avatar && (
                  <div className="blog-avatar-wrap">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      width={46}
                      height={46}
                      className="blog-avatar-img"
                    />
                  </div>
                )}
                <div>
                  <div className="single-blog-author-name">
                    Written by <strong>{post.author?.name}</strong>
                  </div>
                  {(post.publishDate || post.updatedDate) && (
                    <div className="single-blog-date-line">
                      {post.publishDate && `Published on ${post.publishDate}`}
                      {post.publishDate && post.updatedDate && ' · '}
                      {post.updatedDate && `Updated on ${post.updatedDate}`}
                    </div>
                  )}
                </div>
              </div>

              {post.reviewer && (
                <div className="single-blog-review-badge">
                  <IconShield />
                  <span>
                    Fact-Checked by <b>{post.reviewer.name}</b>
                  </span>
                </div>
              )}
            </div>

            {/* Social Share Bar */}
            <BlogShareBar title={post.title} url={articleUrl} />
          </div>
        </header>

        {/* Featured Image */}
        {post.coverImage ? (
          <div className="w blog-narrow single-blog-featured-img-wrap">
            <div className="single-blog-featured-img">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt || post.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 860px"
                style={{ objectFit: 'cover' }}
              />
            </div>
            {post.coverImageAlt && (
              <figcaption className="single-blog-img-caption">
                {post.coverImageAlt}
              </figcaption>
            )}
          </div>
        ) : null}

        {/* Article Body Content */}
        <div className="w blog-narrow single-blog-content-container">
          {/* Key Takeaways Box (HubSpot Summary Style) */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <aside className="blog-key-takeaways">
              <div className="blog-takeaways-header">
                <span className="blog-takeaways-icon">💡</span>
                <h3>Key Takeaways &amp; Executive Summary</h3>
              </div>
              <ul className="blog-takeaways-list">
                {post.keyTakeaways.map((point, idx) => (
                  <li key={idx}>
                    <IconCheck />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* HubSpot-style In-page Table of Contents */}
          <BlogTableOfContents items={post.tableOfContents} />

          {/* Structured Sections */}
          <div className="single-blog-prose">
            {contentSections?.map((section) => (
              <section key={section.id} id={section.id} className="single-blog-section">
                <h2>{section.heading}</h2>

                {section.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx}>{renderInlineMarkdown(p)}</p>
                ))}

                {section.bulletPoints && (
                  <ul className="blog-prose-list">
                    {section.bulletPoints.map((item, bIdx) => (
                      <li key={bIdx}>
                        <IconCheck />
                        <span>{renderInlineMarkdown(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.checklist && (
                  <div className="blog-diagnostic-card">
                    <h4>Clinical Decision Checklist</h4>
                    <div className="blog-diagnostic-items">
                      {section.checklist.map((item, cIdx) => (
                        <div key={cIdx} className="blog-diagnostic-row">
                          <div className="blog-diagnostic-q">
                            <strong>Q: {item.q}</strong>
                          </div>
                          <div className="blog-diagnostic-a">
                            <span>{item.a}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* In-Article Comparison / Data Table */}
            {post.tableData?.headers?.length > 0 && post.tableData?.rows?.length > 0 && (
              <section id="comparison-table" className="single-blog-section">
                <h2>Comparison Table</h2>
                <BlogTable tableData={post.tableData} />
              </section>
            )}

            {/* In-Content Callout Box */}
            <div className="blog-prose-callout">
              <div className="blog-callout-icon">📞</div>
              <div className="blog-callout-content">
                <h4>Need Immediate Care Coordination in Mumbai?</h4>
                <p>
                  Our senior clinical team is available 24×7 to assess your patient’s condition and match verified caregivers within hours across Western Mumbai, Central Mumbai, and Navi Mumbai.
                </p>
                <Link href="/contact-us" className="btn s sm" style={{ marginTop: 10 }}>
                  <IconPhone />
                  Book free assessment
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Share Bar */}
          <BlogShareBar title={post.title} url={articleUrl} />

          {/* Author Bio Box */}
          <BlogAuthorBio author={post.author} reviewer={post.reviewer} />
        </div>
      </article>

      {/* Related Posts Grid */}
      {relatedPosts.length > 0 && (
        <section className="sec mist">
          <div className="w">
            <div className="head c">
              <span className="eyebrow">Continue Reading</span>
              <h2>Related Clinical Guides</h2>
            </div>

            <div className="grid g3">
              {relatedPosts.map((rPost) => (
                <BlogCard key={rPost.id} post={rPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Care Consultation CTA Banner */}
      <CtaSection
        title="Looking for verified nurses or attendants at home?"
        subtitle="Speak directly with our clinical care coordinators for tailored care plans and upfront pricing."
      />
    </>
  );
}
