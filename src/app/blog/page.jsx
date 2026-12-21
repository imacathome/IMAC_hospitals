import React from 'react';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import CtaSection from '@/components/CtaSection';
import { getBlogCategoriesFromPosts, getBlogPosts } from '@/data/blogData';
import './blog.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const posts = await getBlogPosts();
  const featured = posts.find((p) => p.featured && p.coverImage) || posts.find((p) => p.coverImage);

  return {
    title: 'Healthcare & Caregiving Blog | IMAC At Home Mumbai',
    description: 'Expert clinical guides, elderly care protocols, home ICU setups, and patient attendant tips written by healthcare specialists in Mumbai.',
    alternates: {
      canonical: 'https://imacathome.com/blog',
    },
    openGraph: {
      title: 'Healthcare & Caregiving Blog | IMAC At Home',
      description: 'Expert home healthcare guides, elderly assistance tips, and clinical advice.',
      url: 'https://imacathome.com/blog',
      siteName: 'IMAC At Home',
      ...(featured?.coverImage
        ? {
            images: [
              {
                url: featured.coverImage,
                width: 1024,
                height: 735,
                alt: featured.coverImageAlt || 'IMAC At Home Healthcare Insights',
              },
            ],
          }
        : {}),
      locale: 'en_IN',
      type: 'website',
    },
  };
}

export default async function BlogIndexPage({ searchParams }) {
  const resolvedParams = searchParams ? await searchParams : {};
  const currentCategory = resolvedParams?.category || 'All';
  const allPosts = await getBlogPosts();
  const categories = getBlogCategoriesFromPosts(allPosts);
  const posts =
    currentCategory === 'All'
      ? allPosts
      : allPosts.filter((p) => p.category?.toLowerCase() === currentCategory.toLowerCase());

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const listPosts = posts.filter((p) => p.id !== featuredPost?.id);

  return (
    <>
      {/* Blog Hub Hero */}
      <section className="blog-hub-hero">
        <div className="w">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Blog</b>
          </div>

          <div className="blog-hub-header">
            <span className="eyebrow">Clinical Insights &amp; Care Guides</span>
            <h1>Knowledge &amp; guidance for home recovery</h1>
            <p className="lead">
              Practical advice from doctors, registered nurses, and geriatric specialists to help families make informed healthcare decisions at home.
            </p>
          </div>

          {/* Category Tabs */}
          <nav className="blog-cat-nav" aria-label="Blog categories">
            {categories.map((cat) => {
              const isActive =
                (cat === 'All' && (!currentCategory || currentCategory === 'All')) ||
                currentCategory.toLowerCase() === cat.toLowerCase();
              const href = cat === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(cat)}`;

              return (
                <Link
                  key={cat}
                  href={href}
                  className={`blog-cat-pill ${isActive ? 'active' : ''}`}
                >
                  {cat}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Featured Article Section */}
      {featuredPost && (
        <section className="sec white" style={{ paddingBottom: 40, paddingTop: 40 }}>
          <div className="w">
            <div className="blog-section-intro">
              <span className="blog-section-tag">Editor’s Choice</span>
              <h2>Featured Article</h2>
            </div>
            <BlogCard post={featuredPost} featured={true} />
          </div>
        </section>
      )}

      {/* Recent Articles Grid */}
      <section className="sec mist">
        <div className="w">
          <div className="blog-section-intro">
            <span className="blog-section-tag">
              {currentCategory === 'All' ? 'Latest Publications' : `${currentCategory} Guides`}
            </span>
            <h2>{currentCategory === 'All' ? 'All Articles & Clinical Protocols' : `Articles in ${currentCategory}`}</h2>
          </div>

          {listPosts.length > 0 ? (
            <div className="grid g3 blog-grid">
              {listPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="blog-empty-state">
              <p>
                {currentCategory === 'All'
                  ? 'No articles published yet. Check back soon!'
                  : 'No articles found under this category. Check back soon!'}
              </p>
              {currentCategory !== 'All' && (
                <Link href="/blog" className="btn s sm">
                  View all articles
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Free Assessment CTA Banner */}
      <CtaSection
        title="Need personalized medical guidance for your loved one?"
        subtitle="Speak directly with an IMAC care coordinator for a free assessment across Western Mumbai, Central Mumbai and Navi Mumbai."
      />
    </>
  );
}
