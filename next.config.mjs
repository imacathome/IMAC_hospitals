/** @type {import('next').NextConfig} */

// Old WordPress addresses that Google still shows -> matching page on the new site
const OLD_URLS = [
  ['/contact', '/contact-us'],
  ['/services', '/'],
  ['/faq', '/'],
  ['/testimonial', '/'],
  ['/home-care', '/'],
  ['/medical-equipment-at-home', '/equipment'],
  ['/nursing-care-at-home', '/nursing'],
  ['/elderly-care-at-home', '/attendant'],
  ['/teams', '/about'],
  ['/terms-and-conditions', '/terms-conditions'],
  ['/blog-home-care-v1', '/blog'],
  ['/category/:path*', '/blog'],
  [
    '/7-essential-things-to-consider-when-hiring-a-home-healthcare-professional',
    '/blog/7-essential-things-to-consider-when-hiring-a-home-healthcare-professional',
  ],
];

// No matching page yet: temporary, change the target when these pages exist
const NO_PAGE_YET = [
  ['/physiotherapy-at-home', '/'],
  ['/doctor-consultation-at-home', '/'],
];

const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.imacathome.co.in' }],
        destination: 'https://imacathome.co.in/:path*',
        permanent: true,
      },
      ...OLD_URLS.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...NO_PAGE_YET.map(([source, destination]) => ({ source, destination, permanent: false })),
    ];
  },
};

export default nextConfig;
