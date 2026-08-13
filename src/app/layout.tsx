import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const siteUrl = 'https://atelier-wood.example.com';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Atelier Wood — Bespoke Carpentry & Custom Woodwork', template: '%s' },
  description: 'Bespoke carpentry, cabinetry, millwork and selected remodeling executed with precision for refined residential spaces.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Atelier Wood — Bespoke Carpentry & Custom Woodwork', description: 'Bespoke carpentry, cabinetry, millwork and selected remodeling executed with precision for refined residential spaces.', url: '/', siteName: 'Atelier Wood', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Atelier Wood — Bespoke Carpentry & Custom Woodwork', description: 'Bespoke carpentry, cabinetry, millwork and selected remodeling executed with precision for refined residential spaces.' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}><body><Header /><PageTransition><main>{children}</main></PageTransition><Footer /></body></html>; }
