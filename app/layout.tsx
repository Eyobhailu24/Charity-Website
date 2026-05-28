import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import ThemeWrapper from '@/components/theme-wrapper'
import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Hope & Impact - Charity Organization',
  description: 'Making a difference together. Supporting communities through innovative programs and compassionate action.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeWrapper>
          <Navbar />
          <main>{children}</main>
          {/* <Footer /> */}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeWrapper>
      </body>
    </html>
  )
}
