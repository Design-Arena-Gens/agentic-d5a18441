export const metadata = {
  title: 'Aditya Real Estate - Chittorgarh',
  description: 'Premium real estate services in Chittorgarh. Located at Chamti Kheda Road.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>{children}</body>
    </html>
  )
}
