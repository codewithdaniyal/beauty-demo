import type { Metadata } from 'next';
import './globals.css';
import LenisProvider from '@/providers/LenisProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppBubble from '@/components/ui/WhatsAppBubble';
import BookingModal from '@/components/ui/BookingModal';

export const metadata: Metadata = {
  title: 'Salon — Luxury Beauty by Pakistani Women',
  description: 'Experience luxury and grace with our expert beauty and styling services.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang= "en" className = "lenis lenis-smooth" >
      <body className={ `bg-ivory font-sans antialiased text-mocha-500` }>
        <LenisProvider>
        <Navbar />
        < main className = "min-h-screen" >
          { children }
          </main>
          < Footer />
          <WhatsAppBubble />
          < BookingModal />
          </LenisProvider>
          </body>
          </html>
  );
}
