import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/store'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'AMAKA - Fashion Design',
  description: 'Industrial design meets fashion. Atypical leather goods.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
