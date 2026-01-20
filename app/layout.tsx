import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Auto Repuestos Blessing - Repuestos en Honduras | Autopartes Originales',
  description: 'Líderes en la venta de autopartes en Honduras. Calidad, variedad y precios accesibles. Cotizar repuestos automotrices. Envío a domicilio en Tegucigalpa.',
  keywords: ['repuestos en Honduras', 'autopartes originales', 'cotizar repuestos automotrices', 'autopartes Tegucigalpa', 'repuestos automotrices'],
  openGraph: {
    title: 'Auto Repuestos Blessing',
    description: 'Líderes en la venta de autopartes en Honduras',
    type: 'website',
    locale: 'es_HN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}

