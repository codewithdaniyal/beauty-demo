import TransformationsSection from '@/components/sections/TransformationsSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Gallery | Luxury Salon',
    description: 'Browse our bridal makeovers and stunning transformations.',
};

export default function GalleryPage() {
    return (
        <div className= "pt-20" >
        <TransformationsSection />
        </div>
  );
}
