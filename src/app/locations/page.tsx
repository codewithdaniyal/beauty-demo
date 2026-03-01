import LocationsSection from '@/components/sections/LocationsSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Locations | Luxury Salon',
    description: 'Find our salon branches across the city.',
};

export default function LocationsPage() {
    return (
        <div className= "pt-20" >
        <LocationsSection />
        </div>
  );
}
