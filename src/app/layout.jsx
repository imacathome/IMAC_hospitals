import React from 'react';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import '@/components/ServicesGrid/ServicesGrid.css';
import '@/components/WhyChooseUs/WhyChooseUs.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import { ToastProvider } from '@/components/Toast';
import JsonLd from '@/components/JsonLd';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport = {
  themeColor: '#154734',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://imacathome.co.in'),
  title: {
    default: 'IMAC AT HOME — Verified Nurses & Caretakers at Home in Mumbai',
    template: '%s'
  },
  description: 'Professional, compassionate home healthcare across Western Mumbai, Central Mumbai, and Navi Mumbai. Verified nurses, caretakers, medical equipments, physiotherapy and home ICU setup.',
  keywords: [
    'nursing at home mumbai',
    'patient attendant at home thane',
    'home care services navi mumbai',
    'medical equipment on rent mumbai',
    'icu setup at home mumbai',
    'home nursing care andheri',
    'elderly care panvel',
    'post surgery nurse at home'
  ],
  authors: [{ name: 'IMAC AT HOME' }],
  creator: 'IMAC AT HOME',
  publisher: 'IMAC AT HOME',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://imacathome.co.in',
    siteName: 'IMAC AT HOME',
    title: 'IMAC AT HOME — Verified Nurses & Caretakers at Home in Mumbai',
    description: 'Trusted nurses & caretakers at home across Western Mumbai, Central Mumbai & Navi Mumbai. 24×7 care coordinator and transparent pricing.',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'IMAC AT HOME Healthcare',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IMAC AT HOME — Verified Nurses & Attendants at Home in Mumbai',
    description: 'Trusted home healthcare across Mumbai Metropolitan Region.',
    images: ['/images/logo.png'],
  },
  alternates: {
    canonical: 'https://imacathome.co.in',
  },
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PSMJFDG');`,
          }}
        />
        <JsonLd type="MedicalBusiness" />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PSMJFDG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <ToastProvider>
          <div className="frame">
            <Header />
            <main id="main-content">
              {children}
            </main>
            <Footer />
            <MobileActionBar />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
