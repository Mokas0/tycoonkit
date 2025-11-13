import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TycoonKit - Blok Collection & Betting',
  description: 'Collect Bloks, chat with friends, and bet on 1v1 matches!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

