import './globals.css'
import { Montserrat } from 'next/font/google'

// Font se preuzima pri build-u i servira sa naseg domena (posetioci ne salju zahteve Google-u)
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-montserrat',
})

export const metadata = {
  title: 'Tension Barber | Muški frizer Novi Sad',
  description: 'Premium muški frizer u Novom Sadu. Zakazite termin online. Dve lokacije: Bulevar kralja Petra I i Bulevar patrijarha Pavla.',
  keywords: 'frizer, barbershop, muški frizer, Novi Sad, šišanje, brada, fade, tension barber',
  openGraph: {
    title: 'Tension Barber | Muški frizer Novi Sad',
    description: 'Premium muški frizer u Novom Sadu. Zakazite termin online.',
    type: 'website',
    locale: 'sr_RS',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }) {
  return (
    <html lang="sr" className={montserrat.variable}>
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
