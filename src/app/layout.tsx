import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MovieProvider } from '@/context/MovieContext';
import FullscreenPlayer from '@/components/FullscreenPlayer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Netflix Prototype',
  description: 'Netflix-style Web Application Prototype',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#141414] text-white antialiased`}>
        <MovieProvider>
          {children}
          <FullscreenPlayer />
        </MovieProvider>
      </body>
    </html>
  );
}
