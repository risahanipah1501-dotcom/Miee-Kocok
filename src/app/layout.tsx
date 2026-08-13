import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mie Kocok Mang Dadeng - Legenda Kuliner Bandung & Reservasi Bus Wisata',
  description:
    'Sajian mie kocok otentik Bandung sejak era 90-an dengan kaldu sapi 27 rempah, kikil lembut, & sumsum kaki sapi melimpah. Portal resmi reservasi rombongan bus pariwisata.',
  keywords: [
    'Mie Kocok Mang Dadeng',
    'Mie Kocok Bandung',
    'Mie Kocok Spesial Sumsum',
    'Kuliner Legendaris Bandung',
    'Reservasi Bus Pariwisata Bandung',
    'Wisata Kuliner Turangga Lengkong',
    'Makanan Khas Bandung',
  ],
  authors: [{ name: 'Mie Kocok Mang Dadeng' }],
  openGraph: {
    title: 'Mie Kocok Mang Dadeng - Legenda Kuliner Bandung',
    description:
      'Kaldu sapi gurih rempah, kikil empuk meleleh & sumsum kaki sapi utuh. Reservasi rombongan bus pariwisata tanpa komisi perantara.',
    url: 'https://miekocokmangdadeng.co.id',
    siteName: 'Mie Kocok Mang Dadeng',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Mie Kocok Mang Dadeng',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. K.H. Ahmad Dahlan No. 67, Turangga',
      addressLocality: 'Lengkong, Bandung',
      addressRegion: 'Jawa Barat',
      postalCode: '40264',
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.9297297,
      longitude: 107.6253457,
    },
    url: 'https://miekocokmangdadeng.co.id',
    telephone: '+6285221205070',
    priceRange: 'Rp5.000 - Rp47.000',
    servesCuisine: 'Indonesian Culinary, Sundanese Gastronomy',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '22:00',
      },
    ],
  };

  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
