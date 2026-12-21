import React from 'react';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import { ToastProvider } from '@/components/Toast';
import { CallModalProvider } from '@/components/CallModal';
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
  metadataBase: new URL('https://imacathome.com'),
  title: {
    default: 'IMAC At Home — Verified Nurses & Caretakers at Home in Mumbai',
    template: '%s | IMAC At Home'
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
  authors: [{ name: 'IMAC At Home' }],
  creator: 'IMAC At Home',
  publisher: 'IMAC At Home',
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
    url: 'https://imacathome.com',
    siteName: 'IMAC At Home',
    title: 'IMAC At Home — Verified Nurses & Caretakers at Home in Mumbai',
    description: 'Trusted nurses & caretakers at home across Western Mumbai, Central Mumbai & Navi Mumbai. 24×7 care coordinator and transparent pricing.',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'IMAC At Home Healthcare',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IMAC At Home — Verified Nurses & Attendants at Home in Mumbai',
    description: 'Trusted home healthcare across Mumbai Metropolitan Region.',
    images: ['/images/logo.png'],
  },
  alternates: {
    canonical: 'https://imacathome.com',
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
        <JsonLd type="MedicalBusiness" />
      </head>
      <body>
        <ToastProvider>
          <CallModalProvider>
            <div className="frame">
              <Header />
              <main id="main-content">
                {children}
              </main>
              <Footer />
              <MobileActionBar />
            </div>
          </CallModalProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
