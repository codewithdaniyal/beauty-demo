'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { MapPin, Phone, MessageCircle, Navigation } from 'lucide-react';

interface Location {
    id: string;
    name: string;
    address: string;
    city: string;
    phone: string;
    whatsapp: string;
    google_maps_url: string;
    is_active: boolean;
}

export default function LocationsSection() {
    const [locations, setLocations] = useState<Location[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchLocations() {
            try {
                const supabase = createClient();
                const { data, error } = await supabase
                    .from('locations')
                    .select('*')
                    .eq('is_active', true)
                    .order('name');

                if (error) throw error;
                if (data) setLocations(data);
            } catch (error) {
                console.error('Error fetching locations:', error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchLocations();
    }, []);

    const handleWhatsApp = (number: string) => {
        // Strip non-numeric characters
        const cleanNumber = number.replace(/\D/g, '');
        window.open(`https://wa.me/${cleanNumber}?text=Hi! I would like to book an appointment at this location.`, '_blank');
    };

    const handleDirections = (url: string) => {
        window.open(url, '_blank');
    };

    return (
        <section id= "locations" className = "bg-mocha-500 py-24 md:py-32 text-cream-100 overflow-hidden" >
            <div className="container mx-auto px-4 md:px-8" >
                {/* Header */ }
                < motion.div
    initial = {{ opacity: 0, y: 20 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-100px' }}
className = "text-center mb-16"
    >
    <h2 className="font-serif text-5xl md:text-6xl text-cream-100 font-light mb-4" >
        Find Us Near You
            </h2>
            < p className = "text-cream-200/70 text-lg max-w-lg mx-auto" >
                Experience our luxury services at a top - tier salon near you.
                    </p>
                    </motion.div>

{/* Locations Grid */ }
{
    isLoading ? (
        <div className= "flex justify-center py-20" >
        <div className="w-8 h-8 rounded-full border-t-2 border-champagne-300 animate-spin" > </div>
            </div>
                ) : (
        <div className= "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto" >
        {
            locations.map((location, index) => (
                <motion.div
                                key= { location.id }
                                initial = {{ opacity: 0, y: 30 }}
    whileInView = {{ opacity: 1, y: 0 }
}
viewport = {{ once: true, margin: '-50px' }}
transition = {{ delay: index * 0.1, duration: 0.5 }}
className = "bg-mocha-400/50 border border-champagne-300/10 rounded-3xl p-6 md:p-8 hover:border-champagne-300/30 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
    <div className="mb-6 flex-grow" >
        <h3 className="font-serif text-3xl text-cream-100 mb-2" >
            { location.name }
            </h3>
            < div className = "flex items-start gap-2 text-cream-200/80 text-sm mb-4" >
                <MapPin size={ 16 } className = "mt-0.5 shrink-0 text-gold" />
                    <span>{ location.address }, { location.city } </span>
                    </div>
                    < div className = "flex flex-col gap-2 text-sm text-cream-200/70 pl-6 border-l-2 border-champagne-300/20 mb-6" >
                        <p>Mon - Sat: 10:00 AM - 9:00 PM </p>
                            < p > Sun: 12:00 PM - 7:00 PM </p>
                                </div>

                                < div className = "flex items-center gap-2 text-cream-100 text-lg" >
                                    <Phone size={ 18 } className = "text-champagne-300" />
                                        <a href={ `tel:${location.phone}` } className = "hover:text-gold transition-colors" >
                                            { location.phone }
                                            </a>
                                            </div>
                                            </div>

{/* Actions */ }
<div className="grid grid-cols-2 gap-3 mt-auto pt-6 border-t border-champagne-300/10" >
    <button
                                        onClick={ () => handleDirections(location.google_maps_url) }
className = "flex items-center justify-center gap-2 border border-champagne-300/30 text-champagne-200 hover:bg-champagne-100/10 py-3 rounded-xl transition-colors text-sm font-medium"
    >
    <Navigation size={ 16 } />
Directions
    </button>
    < button
onClick = {() => handleWhatsApp(location.whatsapp)}
className = "flex items-center justify-center gap-2 bg-green-600/80 text-white hover:bg-green-600 py-3 rounded-xl transition-colors text-sm font-medium shadow-md shadow-green-900/20"
    >
    <MessageCircle size={ 16 } />
WhatsApp
    </button>
    </div>
    </motion.div>
                        ))}
</div>
                )}
</div>
    </section>
    );
}
