import './globals.css'

export const metadata = {
  title: 'Micheal Black - Portfolio',
  description: 'Professional portfolio of Micheal Black, Senior Software Engineer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}