import ServicesSection from '@/components/sections/ServicesSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Services | Luxury Salon',
    description: 'Explore our premium beauty, bridal, and makeup services.',
};

export default function ServicesPage() {
    return (
        <div className= "pt-20" >
        <ServicesSection />
        </div>
  );
}
