import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CartSegment — Analyze Why Customers Abandon Carts',
  description: 'Segment abandoned cart data by customer demographics and behavior to identify specific reasons different groups don\'t complete purchases. Built for Shopify stores.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b4314a36-6b56-4914-9984-d9c423d3e3e9"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
