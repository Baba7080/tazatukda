import type { Metadata } from 'next';
import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: '700', variable: '--font-display' });

export const metadata: Metadata = {
  title: 'TazaTukda | Premium Healthy Makhana Snacks',
  description: 'TazaTukda offers premium, crunchy makhana snacks with marketplace purchase options. Discover healthy flavors, recipes, and a modern D2C shopping experience.',
  metadataBase: new URL('https://tazatukda.example.com'),
  openGraph: {
    title: 'TazaTukda | Premium Healthy Makhana Snacks',
    description: 'A premium snack brand with healthy makhana, marketplace buy buttons, and an elegant shopping experience.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-white text-slate-950`}>{children}</body>
    </html>
  );
}
