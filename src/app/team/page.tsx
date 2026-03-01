import TeamSection from '@/components/sections/TeamSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Team | Luxury Salon',
    description: 'Meet our master stylists and beauty experts.',
};

export default function TeamPage() {
    return (
        <div className= "pt-20" >
        <TeamSection />
        </div>
  );
}
