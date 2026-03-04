import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Сервис Ритуал — Ритуальные услуги в Москве',
    template: '%s | Сервис Ритуал',
  },
  description: 'Круглосуточная ритуальная служба в Москве и Московской области. Более 15 лет опыта. Организация похорон, кремация, оформление документов. Тел: +7 (977) 745-53-05',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-primary">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
