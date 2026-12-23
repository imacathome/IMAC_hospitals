'use client';

import React, { useState } from 'react';
import './BlogShareBar.css';
import { IconChat, IconPhone } from '@/components/Icons';

export default function BlogShareBar({ title, url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      const shareUrl = url || window.location.href;
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const encodedTitle = encodeURIComponent(title || 'IMAC AT HOME Health Guide');
  const encodedUrl = encodeURIComponent(
    url || (typeof window !== 'undefined' ? window.location.href : 'https://imacathome.co.in/blog')
  );

  return (
    <div className="blog-share-bar">
      <span className="blog-share-label">Share article:</span>

      <div className="blog-share-btns">
        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn wa"
          title="Share on WhatsApp"
        >
          <IconChat />
          <span>WhatsApp</span>
        </a>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn in"
          title="Share on LinkedIn"
        >
          <span>LinkedIn</span>
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn tw"
          title="Share on Twitter"
        >
          <span>X / Twitter</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={`blog-share-btn copy ${copied ? 'copied' : ''}`}
          title="Copy Article Link"
        >
          <span>{copied ? '✓ Link Copied!' : 'Copy Link'}</span>
        </button>
      </div>
    </div>
  );
}
