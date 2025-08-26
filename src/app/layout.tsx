import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Arka EduConnect - Bimbel TNI, Polri, & Kedinasan di Semarang',
  description: 'Bimbingan belajar Psikologi, Akademik, dan Jasmani untuk seleksi TNI, Polri, dan Kedinasan. Pengajar profesional, materi update, fasilitas lengkap. Siap lolos seleksi bersama Bimbel Arka Semarang!',
  keywords: ['Bimbel TNI Polri Semarang', 'Bimbel Kedinasan Semarang', 'Bimbingan Belajar TNI', 'Bimbingan Belajar Polri', 'Tes Psikologi TNI Polri'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
