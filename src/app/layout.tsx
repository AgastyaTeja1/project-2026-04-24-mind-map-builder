import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'MindFlow — Interactive Mind Map Builder',
  description:
    'Create, organize, and share beautiful mind maps with drag-and-drop nodes, auto-layout, and export to PNG and Markdown.',
  keywords: ['mind map', 'brainstorming', 'visual thinking', 'productivity', 'notes'],
  openGraph: {
    title: 'MindFlow — Interactive Mind Map Builder',
    description: 'Beautiful mind maps with drag-and-drop, themes, and export.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#080c1c] text-white h-full overflow-hidden`}>
        {children}
      </body>
    </html>
  );
}
