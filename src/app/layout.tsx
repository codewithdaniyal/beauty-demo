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
          < script
  dangerouslySetInnerHTML = {{
    __html: `
              document.addEventListener("DOMContentLoaded", () => {
                const params = new URLSearchParams(window.location.search);
                
                const defaults = {
                  name: "Luxury Beauty Salon",
                  title: "Premium Beauty Services",
                  subtitle: "Professional Hair, Skin & Makeup"
                };

                const updateElement = (id, paramKey) => {
                  const el = document.getElementById(id);
                  if (el) {
                    el.textContent = params.get(paramKey) || defaults[paramKey];
                  }
                };

                updateElement("salonName", "name");
                updateElement("heroTitle", "title");
                updateElement("heroSubtitle", "subtitle");
              });
            `,
          }
}
        />
  </body>
  </html>
  );
}
