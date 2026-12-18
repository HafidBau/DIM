import type { Metadata } from 'next';
import './globals.css';
import { SimProvider } from '@/context/SimContext';

export const metadata: Metadata = {
  title: 'SIM | Instituto Tecnológico de Morelia',
  description: 'Sistema Integral Modular del Instituto Tecnológico de Morelia',
  icons: {
    icon: '/images/favicon.webp',
    shortcut: '/images/favicon.webp',
    apple: '/images/favicon.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#D5DCE6] font-sans text-slate-800 antialiased">
        <SimProvider>{children}</SimProvider>
      </body>
    </html>
  );
}
