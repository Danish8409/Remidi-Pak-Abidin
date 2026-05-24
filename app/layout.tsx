import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Danish Fathurahman | Portofolio',
  description: 'Portofolio pribadi Danish Fathurahman - Siswa SMK Telkom Malang jurusan RPL yang passionate dalam pengembangan web modern.',
  generator: 'v0.app',
  keywords: ['Danish Fathurahman', 'Portofolio', 'Web Developer', 'SMK Telkom Malang', 'RPL'],
  authors: [{ name: 'Danish Fathurahman' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} bg-[#FFFDF8]`}>
      <body className="font-sans antialiased bg-[#FFFDF8] text-[#3D3428]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
