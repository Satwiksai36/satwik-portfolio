import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "Satwik's Portfolio",
  description: 'Software Engineer & Builder | AI / Full Stack / Systems',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} font-sans bg-primary text-primary antialiased selection:bg-accent-primary selection:text-white`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
