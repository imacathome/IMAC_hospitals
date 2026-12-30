import { IMAGE_MAP } from '@/data/siteData';

const BASE_URL = 'https://imacathome.co.in';

/**
 * Title, description, canonical and social preview (Open Graph / Twitter) for one page.
 * The size in the image file name (…-1024x762.jpg) is used for the preview size.
 */
export function pageMeta({ path, title, description, imageKey, imageAlt }) {
  const url = path === '/' ? BASE_URL : `${BASE_URL}${path}`;
  const src = IMAGE_MAP[imageKey] || IMAGE_MAP.home_11;
  const size = src.match(/-(\d+)x(\d+)\.\w+$/);
  const image = {
    url: src,
    ...(size ? { width: Number(size[1]), height: Number(size[2]) } : {}),
    alt: imageAlt || title,
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'IMAC AT HOME',
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [src] },
  };
}
