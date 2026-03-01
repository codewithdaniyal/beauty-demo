'use client';

import { motion } from 'framer-motion';
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider';
import { useBookingStore } from '@/store/useBookingStore';
import { ArrowRight } from 'lucide-react';

const transformations = [
    {
        id: 1,
        category: 'Hair Color',
        beforeImage: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80',
        afterImage: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80'
    },
    {
        id: 2,
        category: 'Bridal Makeup',
        beforeImage: 'https://images.unsplash.com/photo-1512413915175-1a8c9035fd5e?auto=format&fit=crop&q=80',
        afterImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80'
    },
    {
        id: 3,
        category: 'Skin Glow',
        beforeImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80',
        afterImage: 'https://images.unsplash.com/photo-1506450379854-4694b9f2ffc4?auto=format&fit=crop&q=80'
    }
];

export default function TransformationsSection() {
    const { openModal } = useBookingStore();

    return (
        <section id= "gallery" className = "bg-ivory py-24 md:py-32 overflow-hidden border-t border-cream-200" >
            <div className="container mx-auto px-4 md:px-8" >
                {/* Header */ }
                < motion.div
    initial = {{ opacity: 0, y: 20 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-100px' }}
className = "text-center mb-16"
    >
    <h2 className="font-serif text-5xl md:text-6xl text-mocha-500 mb-6 font-light" >
        Real Transformations < br className = "md:hidden" />
            <span className="italic text-gold" > Real Stories </span>
                </h2>
                < p className = "text-mocha-200 text-lg max-w-lg mx-auto" >
                    Swipe to reveal the magic
                        </p>
                        </motion.div>

{/* Sliders Grid */ }
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16" >
{
    transformations.map((item, index) => (
        <motion.div
                            key= { item.id }
                            initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-50px' }}
transition = {{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
                        >
    <BeforeAfterSlider
                                beforeImage={ item.beforeImage }
afterImage = { item.afterImage }
category = { item.category }
    />
    </motion.div>
                    ))}
</div>

{/* CTA */ }
<motion.div
                    initial={ { opacity: 0, y: 20 } }
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true }}
className = "text-center"
    >
    <button
                        onClick={ () => openModal() }
className = "inline-flex items-center gap-2 text-mocha-500 font-serif text-xl border-b-2 border-gold pb-1 hover:text-gold transition-colors group"
    >
    Book Your Transformation
        < ArrowRight size = { 20} className = "transform group-hover:translate-x-1 transition-transform" />
            </button>
            </motion.div>
            </div>
            </section>
    );
}
