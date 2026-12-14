import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { github, telegram } from '../data'
import { absoluteUrl, siteUrl } from '../site'

const sans = localFont({
  src: './fonts/geist-latin.woff2',
  variable: '--font-sans',
  weight: '100 900',
  display: 'swap',
})
const mono = localFont({
  src: './fonts/geist-mono-latin.woff2',
  variable: '--font-mono',
  weight: '100 900',
  display: 'swap',
  preload: false,
})

const title = 'Orn Vinseyla | Full-Stack Developer'
const description =
  'Full-stack projects, DevOps, and AI-assisted development by Orn Vinseyla, a software developer based in Phnom Penh, Cambodia.'
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Orn Vinseyla' },
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    type: 'website',
    url: siteUrl,
    images: [
      {
        url: absoluteUrl('images/share.jpg'),
        width: 1200,
        height: 630,
        alt: 'Orn Vinseyla, Full-Stack Developer',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description, images: [absoluteUrl('images/share.jpg')] },
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Orn Vinseyla',
  jobTitle: 'Full-Stack Developer',
  url: siteUrl,
  image: absoluteUrl('images/portrait.webp'),
  sameAs: [github, telegram],
  homeLocation: { '@type': 'Place', name: 'Phnom Penh, Cambodia' },
}

const restoreTheme = `try{const theme=localStorage.getItem('portfolio-theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable + ' ' + mono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  )
}
