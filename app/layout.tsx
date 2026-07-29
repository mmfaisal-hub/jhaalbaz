import type { Metadata } from 'next';
import { Anek_Bangla, Hind_Siliguri } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const anekBangla = Anek_Bangla({ 
  subsets: ['bengali'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-anek-bangla',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
});

export const metadata: Metadata = {
  title: 'ঝালবাজ | Jhalbaz - Modern Spicy Food Restaurant',
  description: 'যাদের কাছে ঝাল শুধু স্বাদ না, একটা নেশা — তাদের জন্য ঝালবাজ। বাংলাদেশের প্রথম কাস্টম স্পাইস লেভেল রেস্টুরেন্ট।',
  openGraph: {
    title: 'ঝালবাজ | Jhalbaz',
    description: 'যাদের কাছে ঝাল শুধু স্বাদ না, একটা নেশা — তাদের জন্য ঝালবাজ। বাংলাদেশের প্রথম কাস্টম স্পাইস লেভেল রেস্টুরেন্ট।',
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Jhalbaz',
    url: 'https://jhalbaz.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ঝালবাজ | Jhalbaz',
    description: 'যাদের কাছে ঝাল শুধু স্বাদ না, একটা নেশা — তাদের জন্য ঝালবাজ।',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Jhalbaz (ঝালবাজ)',
  image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop',
  '@id': '',
  url: 'https://jhalbaz.vercel.app',
  telephone: '01711-000000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'House 12, Road 4, Dhanmondi',
    addressLocality: 'Dhaka',
    postalCode: '1205',
    addressCountry: 'BD'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 23.7461,
    longitude: 90.3742
  },
  servesCuisine: 'Spicy Bengali, Fusion',
  priceRange: '$$',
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
        'Sunday'
      ],
      opens: '11:00',
      closes: '23:00'
    }
  ]
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${anekBangla.variable} ${hindSiliguri.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
