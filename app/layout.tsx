import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IT Career Path Assessment',
  description: 'Discover your ideal IT career path',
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
