import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Ritu Mahajan - Premium Jaipur Escort & Call Girls Service',
  description: 'Book Verified Premium Jaipur Call Girls & Escorts with Ritu Mahajan. Safe, Discreet & High-Class Service in Jaipur. 24x7 Available.',
  keywords: ['Jaipur Escort', 'Jaipur Call Girls', 'Call Girls in Jaipur', 'Ritu Mahajan', 'Independent Escort Jaipur', 'Premium Escorts Jaipur'],
  authors: [{ name: 'Ritu Mahajan' }],
  openGraph: {
    title: 'Ritu Mahajan - Top Jaipur Escort Service',
    description: 'Premium & Verified Call Girls in Jaipur',
    images: [{ url: 'https://www.ritumahajan.com/images/girls/priya-mahajan-escort.jpg' }],
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.ritumahajan.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} bg-slate-950 text-slate-100 antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}