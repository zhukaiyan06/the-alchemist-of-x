import type { Metadata, Viewport } from 'next';
import { Inter, Crimson_Text, Cinzel, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const crimsonText = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'The Alchemist of X | AI Conversations with Elon Musk',
  description: 'A magical conversation experience where AI meets the soul of innovation. Chat with a digital Elon Musk persona.',
  keywords: ['AI', 'Chat', 'Elon Musk', 'GLM', 'Interactive', 'Magic'],
  authors: [{ name: 'The Alchemist' }],
  openGraph: {
    title: 'The Alchemist of X',
    description: 'A magical conversation experience with the digital essence of innovation',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${crimsonText.variable} ${cinzel.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-abyss text-parchment font-serif antialiased">
        {/* 背景装饰 */}
        <div className="fixed inset-0 pointer-events-none">
          {/* 渐变叠加 */}
          <div className="absolute inset-0 bg-magical-gradient opacity-50" />
          
          {/* 光晕点 */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sulfur/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emotion-euphoria/5 rounded-full blur-3xl" />
        </div>
        
        {/* 主内容 */}
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}