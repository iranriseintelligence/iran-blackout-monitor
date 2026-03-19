export const metadata = {
  title: 'Iran Internet Blackout Monitor — Rise Iran Intelligence Monitor',
  description: 'Live tracker documenting every internet shutdown by the Islamic Republic of Iran from 2009 to today. Data from NetBlocks, OONI, IODA, Amnesty International, Human Rights Watch.',
  openGraph: {
    title: 'Iran Internet Blackout Monitor',
    description: '92 million people offline. Live counter tracking internet shutdowns in Iran since 2009.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iran Internet Blackout Monitor',
    description: '92 million people offline. Live counter tracking internet shutdowns in Iran since 2009.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
