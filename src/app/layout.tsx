import type { Metadata, Viewport } from 'next';
import './globals.css';
import {PC_TENANT} from '@/lib/pc-tenant';
import {CompanyProfileProvider} from './company-profile';

const siteUrl = process.env.NEXT_PUBLIC_PC_APP_URL || (PC_TENANT.id==='htl'?'https://production-control-sable.vercel.app':`https://${PC_TENANT.id}.inventory-control.nixinx.app`);
const title = `${PC_TENANT.name} | Production Control`;
const description = 'Conteo de inventario y control de producción';
const brandVersion = 'bt-20261015';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${PC_TENANT.name} Production Control`,
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    title: PC_TENANT.id==='htl'?'HT Production':'Production Control',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: `/nixinx-production.svg?v=2.1`, sizes: 'any', type: 'image/svg+xml' },
      { url: `/brand-icon?size=192&v=2.1`, sizes: '192x192', type: 'image/png' },
      { url: `/brand-icon?size=512&v=2.1`, sizes: '512x512', type: 'image/png' },
    ],
    shortcut: `/nixinx-production.svg?v=2.1`,
    apple: [{ url: `/brand-icon?size=180&v=2.1`, sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    siteName: 'Business Transformation',
    locale: 'es_CA',
    images: [{
      url: `/bt-production-preview.png?v=${brandVersion}`,
      width: 1200,
      height: 630,
      alt: 'Business Transformation — Conteo de inventario y control de producción',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`/bt-production-preview.png?v=${brandVersion}`],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E7F5EF',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" translate="no">
      <head><meta name="google" content="notranslate" /></head>
      <body><CompanyProfileProvider>{children}</CompanyProfileProvider></body>
    </html>
  );
}
