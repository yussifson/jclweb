import type { Metadata } from 'next';
import './globals.css';
import './construction.css';
import './guides.css';
import './privacy.css';
import OrganizationJsonLd from '@/components/seo/OrganizationJsonLd';
import { SITE_NAME, SITE_URL } from '@/lib/seo/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: '1YrkFwG3bb8OJThXnugbQMPgig__QfqxjKuzKnDuXHM',
    other: { 'msvalidate.01': '484B35AD7311C35C6F0C4641C27D821C' },
  },
  title: SITE_NAME + ' | Construction, Real Estate & Partnerships in Ghana',
  description: 'Explore JCL Royal Group’s work in Ghana across construction, real estate, mining support, steel fabrication, electronics and travel. Discover partnership opportunities.',
  keywords: [SITE_NAME, 'JCL Real Estate', 'Construction Ghana', 'Mining support', 'Steel fabrication', 'Tonefo', 'Travel and tours', 'Partnerships in Ghana'],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GH" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=official-logo" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=official-logo" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=official-logo" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=official-logo" />
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
