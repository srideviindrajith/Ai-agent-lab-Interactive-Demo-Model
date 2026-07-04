import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  title: 'NEXUS // AI Agent Workstation',
  description: 'Futuristic live AI tool workstation. Execute intelligent agents for lead generation, content creation, sales closing, and customer support in real-time.',
  openGraph: {
    title: 'NEXUS // AI Agent Workstation',
    description: 'Futuristic live AI tool workstation. Execute intelligent agents for lead generation, content creation, sales closing, and customer support in real-time.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXUS // AI Agent Workstation',
    description: 'Futuristic live AI tool workstation.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${inter.className} font-sans bg-cyber-black text-cyber-silver overflow-x-hidden`}>
        <Navbar />
        <main className="min-h-screen relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
