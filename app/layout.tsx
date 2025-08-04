import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mountain View Guest House - Peaceful Retreat in Nature',
  description: 'Experience tranquility at our beautiful guest house. Comfortable rooms, stunning views, and warm hospitality await you.',
  keywords: 'guest house, accommodation, nature retreat, mountain view, peaceful stay',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isHomePage = typeof window !== 'undefined' && window.location.pathname === '/';

  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}