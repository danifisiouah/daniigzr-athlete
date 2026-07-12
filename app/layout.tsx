import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Analytics } from '@/lib/analytics';
import { siteConfig, seo } from '@/content/landing';

// Fuente autoalojada por next/font: sin peticiones a fonts.googleapis.com en
// tiempo de ejecución (mejor rendimiento y privacidad).
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: seo.title,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: seo.description,
  alternates: {
    // EDITAR: si el dominio final cambia, actualiza NEXT_PUBLIC_SITE_URL (.env.local).
    canonical: '/',
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: siteConfig.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Schema.org básico (JSON-LD). No incluye datos no verificados (sin
// dirección física, teléfono ni valoraciones inventadas).
const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.brandName,
  description: seo.description,
  founder: {
    '@type': 'Person',
    name: siteConfig.professionalName,
    jobTitle: siteConfig.positioning,
  },
  areaServed: 'ES',
  url: siteConfig.siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
