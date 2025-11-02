import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Swing Trading Patterns',
  description: 'Interactive swing trading patterns with entry and exit points',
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
