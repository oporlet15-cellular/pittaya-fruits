import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/cartContext';
import { LanguageProvider } from '@/lib/languageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import LineChatModal from '@/components/LineChatModal';
import CookieConsent from '@/components/CookieConsent';

export const metadata: Metadata = {
  metadataBase: new URL('https://pittayafruits.com'),
  title: {
    default: 'ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits) — กระเช้าผลไม้พรีเมียม & ผลไม้เดลิเวอรี่ กทม.',
    template: '%s | ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits)',
  },
  description: 'ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits) ประสบการณ์กว่า 20 ปี คัดผลไม้สดพรีเมียม กระเช้าของขวัญผูกริบบิ้นฟรี ชุดผลไม้ไหว้เจ้ามงคลถาดแดง และเซ็ตผลไม้จัดเบรค จัดส่งด่วนด้วยรถยนต์ทั่วกรุงเทพฯ และปริมณฑล โทร 082-659-8893',
  keywords: [
    'กระเช้าผลไม้',
    'กระเช้าผลไม้เดลิเวอรี่',
    'กระเช้าผลไม้ บางกะปิ',
    'กระเช้าผลไม้ นวมินทร์',
    'กระเช้าผลไม้ คลองจั่น',
    'กระเช้าผลไม้พรีเมียม',
    'ร้านผลไม้เจ๊อึ่ง',
    'ร้านผลไม้ บางกะปิ',
    'ชุดผลไม้ไหว้เจ้า',
    'ชุดผลไม้ไหว้พระ',
    'ชุดผลไม้ไหว้เจ้า 5 อย่าง',
    'ชุดผลไม้ไหว้เจ้า 7 อย่าง',
    'ชุดผลไม้ไหว้เจ้า 9 อย่าง',
    'ผลไม้จัดเบรค',
    'ผลไม้จัดเบรค กทม.',
    'ผลไม้จัดเบรค สัมมนา',
    'กล่องของขวัญผลไม้',
    'เชอร์รี่นำเข้า 4J',
    'Pittaya Fruits',
  ],
  alternates: {
    canonical: 'https://pittayafruits.com',
  },
  openGraph: {
    title: 'ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits) — กระเช้าผลไม้พรีเมียม & ผลไม้เดลิเวอรี่ กทม.',
    description: 'กระเช้าผลไม้สดคัดพิเศษ ริบบิ้นฟรี ชุดผลไม้ไหว้เจ้ามงคล และเซ็ตผลไม้จัดเบรค จัดส่งรถยนต์ทั่ว กทม.',
    url: 'https://pittayafruits.com',
    siteName: 'ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits)',
    locale: 'th_TH',
    type: 'website',
    images: [
      {
        url: '/basket-premium.jpg',
        width: 1024,
        height: 1024,
        alt: 'กระเช้าผลไม้พรีเมียม ร้านผลไม้เจ๊อึ่ง',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'ร้านผลไม้เจ๊อึ่ง (Pittaya Fruits)',
  alternateName: 'Pittaya Fruits',
  image: 'https://pittayafruits.com/basket-premium.jpg',
  url: 'https://pittayafruits.com',
  telephone: '+66826598893',
  priceRange: '฿79 - ฿4,000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ซอยนวมินทร์ 8',
    addressLocality: 'คลองจั่น',
    addressRegion: 'เขตบางกะปิ กรุงเทพมหานคร',
    postalCode: '10240',
    addressCountry: 'TH',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.7748255,
    longitude: 100.6456941,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '06:00',
      closes: '15:30',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Bangkok' },
    { '@type': 'AdministrativeArea', name: 'Nonthaburi' },
    { '@type': 'AdministrativeArea', name: 'Samut Prakan' },
    { '@type': 'AdministrativeArea', name: 'Pathum Thani' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Noto+Serif+Thai:wght@300;400;500;600;700&family=Noto+Serif:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-surface text-on-surface flex flex-col min-h-screen font-sans selection:bg-secondary/20 selection:text-secondary">
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1 w-full pt-28 pb-16">{children}</main>
            <Footer />
            <CartDrawer />
            <LineChatModal />
            <CookieConsent />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
