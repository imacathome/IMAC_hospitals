import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './BlogCard.css';
import { IconClock } from '@/components/Icons';

export default function BlogCard({ post, featured = false }) {
  if (!post) return null;

  return (
    <article className={`blog-card ${featured ? 'featured' : ''}`}>
      <Link href={`/blog/${post.slug}`} className="blog-card-thumb-link" aria-label={post.title}>
        <div
          className="blog-card-thumb"
          style={!post.coverImage ? { background: post.color || '#2F4164' } : undefined}
        >
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt || post.title}
              fill
              sizes={featured ? '(max-width: 900px) 100vw, 600px' : '(max-width: 900px) 100vw, 380px'}
              style={{ objectFit: 'cover' }}
            />
          ) : null}
        </div>
      </Link>

      <div className="blog-card-body">
        <div className="blog-card-meta-top">
          <span className="blog-pill">{post.category}</span>
          <span className="blog-read-time">
            <IconClock />
            {post.readTime}
          </span>
        </div>

        <h3 className="blog-card-title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="blog-card-excerpt">{post.excerpt}</p>

        <div className="blog-card-author">
          {post.author?.avatar && (
            <div className="blog-avatar-wrap">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={38}
                height={38}
                className="blog-avatar-img"
              />
            </div>
          )}
          <div className="blog-author-text">
            <span className="blog-author-name">{post.author?.name}</span>
            <span className="blog-post-date">{post.publishDate}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
