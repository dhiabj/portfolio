import './globals.css';
import { Archivo, Noto_Kufi_Arabic } from 'next/font/google';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/siteConfig';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
});

// One word in the footer: a single weight, fetched only when the text needs it.
const kufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: '400',
  preload: false,
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata = {
  title: {
    template: '%s | Dhia Bejaoui',
    default: 'Dhia Bejaoui, Fullstack & Systems Engineer',
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  themeColor: '#1B3FD6',
  keywords: [
    'Next.js',
    'React.js',
    'JavaScript',
    'TypeScript',
    'HTML5',
    'CSS3',
    'PHP',
    'SQL',
    'Symfony',
    'Redux',
    'React Native',
    'Tailwind CSS',
    'Firebase',
    'MongoDB',
    'Express.js',
    'Node.js',
    'FastAPI',
    'NestJS',
    'Git',
    'Portfolio',
    'Fullstack',
    'Web Developer',
    'Software Engineer',
    'Systems Engineer',
    'Dhia Bejaoui',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: 'Dhia Bejaoui, Fullstack & Systems Engineer',
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/og.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhia Bejaoui, Fullstack & Systems Engineer',
    description: SITE_DESCRIPTION,
    images: ['/images/og.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${kufi.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
