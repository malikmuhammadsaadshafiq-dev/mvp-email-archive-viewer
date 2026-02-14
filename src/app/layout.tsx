import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Email Archive Viewer',
  description: 'Client-side email archive browser with instant search',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-cream">{children}</body>
    </html>
  )
}