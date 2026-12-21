/**
 * Blog Data Repository & Normalizer
 * All blog posts and categories are fetched from IMAC-Backend.
 */
import { fetchPublicBlogBySlug, fetchPublicBlogs } from '@/lib/api';

function formatDisplayDate(dateStr = '') {
  if (!dateStr) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const parsed = new Date(`${dateStr}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(parsed);
    }
  }
  return dateStr;
}

function extractMarkdownTable(body = '') {
  const blocks = String(body || '').replace(/\r\n/g, '\n').split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length >= 2 && lines[0].includes('|') && /^[\s|:-]+$/.test(lines[1])) {
      const splitRow = (line) =>
        line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const headers = splitRow(lines[0]);
      const rows = lines.slice(2).map(splitRow);
      if (headers.length > 0 && rows.length > 0) {
        return { caption: 'Comparison Table', headers, rows };
      }
    }
  }
  return null;
}

/**
 * Convert simple CMS Markdown body into structured contentSections & TOC.
 */
function markdownToSections(body = '') {
  const cleanedBlocks = String(body || '')
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .filter((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      return !(lines.length >= 2 && lines[0].includes('|') && /^[\s|:-]+$/.test(lines[1]));
    });
  const lines = cleanedBlocks.join('\n\n').split('\n');
  const sections = [];
  let current = { id: 'overview', heading: 'Overview', paragraphs: [], bulletPoints: [] };
  let hasExplicitSection = false;
  let paragraphBuffer = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      current.paragraphs.push(paragraphBuffer.join(' ').trim());
      paragraphBuffer = [];
    }
  };

  const pushCurrent = () => {
    flushParagraph();
    if (hasExplicitSection || current.paragraphs.length || current.bulletPoints.length) {
      sections.push({
        id: current.id,
        heading: current.heading,
        paragraphs: current.paragraphs,
        ...(current.bulletPoints.length ? { bulletPoints: current.bulletPoints } : {}),
      });
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      continue;
    }

    if (line.startsWith('## ')) {
      pushCurrent();
      const heading = line.slice(3).trim();
      const id =
        heading
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || `sec-${sections.length + 1}`;
      current = { id, heading, paragraphs: [], bulletPoints: [] };
      hasExplicitSection = true;
    } else if (line.startsWith('### ')) {
      flushParagraph();
      current.paragraphs.push(line.slice(4).trim());
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph();
      const item = line.slice(2).trim();
      if (item) current.bulletPoints.push(item);
    } else if (line.startsWith('> ')) {
      flushParagraph();
      const quote = line.slice(2).trim();
      if (quote) current.paragraphs.push(quote);
    } else {
      paragraphBuffer.push(line);
    }
  }

  pushCurrent();
  return sections;
}

const FEMALE_NAME_HINTS = [
  'priya', 'ananya', 'meenakshi', 'neha', 'sneha', 'pooja', 'kavita', 'kavya',
  'sunita', 'asha', 'divya', 'shreya', 'nisha', 'ritu', 'sonal', 'aditi', 'swati',
  'radha', 'meera', 'anita', 'geeta', 'lata', 'sita', 'naina', 'anjali', 'rashmi',
  'bhavna', 'shilpa', 'pallavi', 'deepika', 'jyoti', 'komal', 'lakshmi', 'madhu',
  'mamta', 'manisha', 'maya', 'padma', 'preeti', 'rani', 'rekha', 'roshni', 'ruchi',
  'sakshi', 'sarika', 'seema', 'shikha', 'shobha', 'simran', 'smriti', 'sonali',
  'sonia', 'suman', 'sujata', 'sushma', 'tanvi', 'vandana', 'varsha', 'vidya',
  'aparna', 'mrs', 'ms', 'miss',
];

function resolveAuthorAvatar(authorName = '', rawAvatar = '') {
  if (
    rawAvatar === '/images/avatars/avatar-female.svg' ||
    rawAvatar === '/images/avatars/avatar-male.svg'
  ) {
    return rawAvatar;
  }
  const normalized = String(authorName || '').toLowerCase();
  const isFemale = FEMALE_NAME_HINTS.some((hint) => new RegExp(`\\b${hint}\\b`, 'i').test(normalized));
  return isFemale ? '/images/avatars/avatar-female.svg' : '/images/avatars/avatar-male.svg';
}

/**
 * Normalize an IMAC-Backend BlogPost document into the UI shape.
 */
function normalizeBackendPost(post) {
  if (!post) return null;

  const contentSections = Array.isArray(post.contentSections) && post.contentSections.length > 0
    ? post.contentSections
    : post.body
      ? markdownToSections(post.body)
      : [];

  const tableOfContents = Array.isArray(post.tableOfContents) && post.tableOfContents.length > 0
    ? post.tableOfContents
    : contentSections.map((s) => ({ id: s.id, title: s.heading }));

  const hasValidTable =
    Array.isArray(post.tableData?.headers) &&
    post.tableData.headers.length > 0 &&
    Array.isArray(post.tableData?.rows) &&
    post.tableData.rows.length > 0;
  const parsedMdTable = !hasValidTable && post.body ? extractMarkdownTable(post.body) : null;
  const resolvedTableData = hasValidTable ? post.tableData : parsedMdTable;

  const authorName =
    post.authorProfile?.name ||
    (typeof post.author === 'object' ? post.author?.name : post.author) ||
    'IMAC Clinical Team';

  const rawAvatar =
    post.authorProfile?.avatar ||
    (typeof post.author === 'object' ? post.author?.avatar : '') ||
    post.authorAvatar ||
    '';

  const authorObj = {
    name: authorName,
    role:
      post.authorProfile?.role ||
      (typeof post.author === 'object' ? post.author?.role : '') ||
      'Home Healthcare Editorial',
    avatar: resolveAuthorAvatar(authorName, rawAvatar),
    bio:
      post.authorProfile?.bio ||
      (typeof post.author === 'object' ? post.author?.bio : '') ||
      'Clinical guidance reviewed by IMAC At Home coordinators and registered nurses.',
  };

  return {
    id: post._id || post.id || post.slug,
    slug: post.slug,
    title: post.title || '',
    subtitle: post.subtitle || '',
    category: post.category || post.cat || 'Guides',
    status: post.status || 'Published',
    featured: Boolean(post.featured),
    area: post.area || 'Mumbai',
    isoDate: post.date || '',
    publishDate: post.publishDate || formatDisplayDate(post.date) || '',
    updatedDate: post.updatedDate || '',
    readTime: post.readTime || '5 min read',
    kw: post.kw || '',
    metaT: post.metaT || '',
    metaD: post.metaD || '',
    excerpt: post.excerpt || post.metaD || '',
    body: post.body || '',
    color: post.color || '#2F4164',
    coverImage:
      post.coverImage ||
      'https://res.cloudinary.com/inmbpem1/image/upload/v1797661115/imac-blogs/coverNurseVsAttendant.jpg',
    coverImageAlt: post.coverImageAlt || post.title || 'IMAC At Home Healthcare Guide',
    author: authorObj,
    reviewer: post.reviewer?.name ? post.reviewer : null,
    keyTakeaways: Array.isArray(post.keyTakeaways) ? post.keyTakeaways.filter(Boolean) : [],
    tableData: resolvedTableData,
    relatedPostSlugs: Array.isArray(post.relatedPostSlugs) ? post.relatedPostSlugs : [],
    contentSections,
    tableOfContents,
  };
}

export function getBlogCategoriesFromPosts(posts = []) {
  const seen = new Set(['All']);
  const categories = ['All'];
  for (const post of posts) {
    const cat = String(post?.category || '').trim();
    if (cat && !seen.has(cat)) {
      seen.add(cat);
      categories.push(cat);
    }
  }
  return categories;
}

export async function getBlogPosts({ category = 'All', search = '' } = {}) {
  try {
    const apiPosts = await fetchPublicBlogs({ category, search });
    if (!Array.isArray(apiPosts)) return [];
    return apiPosts.map(normalizeBackendPost).filter(Boolean);
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug) {
  try {
    const { post } = await fetchPublicBlogBySlug(slug);
    return post ? normalizeBackendPost(post) : null;
  } catch {
    return null;
  }
}

export async function getRelatedPosts(currentSlug, limit = 3) {
  try {
    const { related } = await fetchPublicBlogBySlug(currentSlug);
    if (!Array.isArray(related)) return [];
    return related.slice(0, limit).map(normalizeBackendPost).filter(Boolean);
  } catch {
    return [];
  }
}
