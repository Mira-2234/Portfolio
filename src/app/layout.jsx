import './globals.css'

export const metadata = {
  title: 'Tasmim Mira | MERN Stack Developer',
  description: 'Portfolio of Tasmim Mira – Aspiring MERN Stack & Frontend Developer from Chattogram, Bangladesh.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
