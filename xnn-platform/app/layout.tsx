import type { Metadata } from 'next';
import { Inter, Libre_Baskerville } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-libre-baskerville',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Xana National News (XNN) - The World, Delivered with Precision',
    template: '%s | XNN',
  },
  description: 'Xana National News provides authoritative coverage of global events with unmatched depth and clarity. Breaking news, investigative reporting, and in-depth analysis.',
  keywords: ['news', 'breaking news', 'world news', 'politics', 'business', 'technology', 'journalism'],
  authors: [{ name: 'XNN Editorial Team' }],
  creator: 'Xana National News',
  publisher: 'Xana National News',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://xnn.com',
    siteName: 'Xana National News',
    title: 'Xana National News (XNN)',
    description: 'The world, delivered with precision.',
    images: [
      {
        url: 'https://xnn.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Xana National News',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@xnn',
    creator: '@xnn',
    title: 'Xana National News (XNN)',
    description: 'The world, delivered with precision.',
    images: ['https://xnn.com/twitter-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://xnn.com',
    languages: {
      'en-US': 'https://xnn.com',
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${libreBaskerville.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
