'use client';

import { motion } from 'framer-motion';
import { useBookingStore } from '@/store/useBookingStore';
import { Calendar } from 'lucide-react';

import Image from 'next/image';

const team = [
    { name: 'Sana Raza', title: 'Master Hair Stylist', experience: '12 years', specialty: 'Bridal & Color', bio: "Trained in London, Sana brings international trends to Pakistani brides.", location: 'DHA', image: '/images/Sana Raza.jpeg' },
    { name: 'Fatima Khan', title: 'Skin Specialist', experience: '8 years', specialty: 'Facials & Anti-aging', bio: "Certified dermal therapist specializing in South Asian skin tones.", location: 'Clifton', image: '/images/fatima khan.jpeg' },
    { name: 'Ayesha Malik', title: 'Nail Artist', experience: '6 years', specialty: '3D Nail Art', bio: "Instagram-famous nail artist with 200k+ followers.", location: 'Gulshan', image: '/images/ayesha malik.jpeg' },
    { name: 'Zara Ahmed', title: 'Makeup Artist', experience: '10 years', specialty: 'Editorial Makeup', bio: "Featured in Vogue Pakistan and has worked with top designers.", location: 'DHA', image: '/images/zara ahmed.jpeg' },
    { name: 'Noor Hassan', title: 'Threading Expert', experience: '15 years', specialty: 'Brows & Waxing', bio: "The go-to brow artist for Karachi's most discerning clients.", location: 'Defence', image: '/images/noor hassan.jpeg' },
    { name: 'Hina Javed', title: 'Senior Stylist', experience: '9 years', specialty: 'Hair Treatments', bio: "Keratin and hair restoration specialist.", location: 'Clifton', image: '/images/hina javed.jpeg' }
];

export default function TeamSection() {
    const { openModal } = useBookingStore();

    return (
        <section id= "team" className = "bg-warmwhite py-24 md:py-32 overflow-hidden" >
            <div className="container mx-auto px-4 md:px-8" >
                {/* Header */ }
                < motion.div
    initial = {{ opacity: 0, y: 20 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-100px' }}
className = "text-center mb-16"
    >
    <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4 font-medium" > MEET THE ARTISTS </p>
        < h2 className = "font-serif text-5xl md:text-6xl text-mocha-500 mb-6 font-light" >
            Hands That < span className = "italic text-gold" > Create Magic </span>
                </h2>
                < p className = "text-mocha-200 text-lg max-w-lg mx-auto" >
                    Award - winning stylists with decades of combined expertise
                        </p>
                        </motion.div>

{/* Team Bento Grid */ }
<motion.div
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]"
    >
{
    team.map((member, index) => {
        const isFeatured = index === 0;
        const cardSpan = isFeatured ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1';
        const initials = member.name.split(' ').map(n => n[0]).join('');

        return (
            <motion.div
                                key= { member.name }
        initial = {{ opacity: 0, scale: 0.95, y: 20 }
    }
                                whileInView = {{ opacity: 1, scale: 1, y: 0 }}
viewport = {{ once: true, margin: '-50px' }}
transition = {{ type: "spring", stiffness: 300, damping: 30, delay: index * 0.1 }}
className = {`group relative bg-cream-100 rounded-[2rem] overflow-hidden flex flex-col cursor-pointer ${cardSpan} ${isFeatured ? 'ring-2 ring-gold/30' : ''}`}
onClick = {() => openModal()}
                            >
    {/* Image Box Area */ }
    < div className = "relative flex-grow w-full bg-gradient-to-br from-blush-200 to-mocha-100 flex items-center justify-center overflow-hidden" >
        {
            member.image ? (
                <Image
                src= { member.image }
                alt={ member.name }
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                unoptimized
            />
        ) : (
    <span className= "font-serif text-6xl md:text-8xl text-mocha-300 opacity-50 transform group-hover:scale-110 transition-transform duration-700" >
    { initials }
    </span>
        )}
{
    isFeatured && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-mocha-500 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm flex items-center gap-1.5 z-10" >
            <span>⭐</span> FEATURED ARTIST
                </div>
                                    )
}
</div>

{/* Content below image */ }
<div className="p-5 md:p-6 bg-cream-100 z-10 transition-transform duration-500 group-hover:-translate-y-2" >
    <div className="flex justify-between items-start mb-2" >
        <div>
        <h3 className="font-serif text-lg md:text-xl text-mocha-500 font-medium leading-tight" >
            { member.name }
            </h3>
            < p className = "text-gold text-xs uppercase tracking-widest mt-1" >
                { member.title }
                </p>
                </div>
                < span className = "text-[10px] md:text-xs text-mocha-200 bg-cream-200 rounded-full px-2.5 py-1 whitespace-nowrap" >
                    { member.location }
                    </span>
                    </div>
                    </div>

{/* Hover Overlay */ }
<div className="absolute inset-0 bg-mocha-500/95 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col justify-between p-6 md:p-8" >
    <div>
    <h3 className="font-serif text-2xl text-cream-100 mb-2" > { member.name } </h3>
        < span className = "inline-block bg-gold/20 text-gold text-xs px-3 py-1 rounded-full mb-4 font-medium border border-gold/30" >
            { member.specialty }
            </span>
            < p className = "text-champagne-100 text-sm md:text-base leading-relaxed font-light" >
                { member.bio }
                </p>
                < p className = "text-champagne-200/60 text-xs mt-4 uppercase tracking-wider" >
                    { member.experience } Experience
                        </p>
                        </div>
                        < button
className = "w-full bg-gold text-white rounded-full py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gold-light transition-colors mt-6 shadow-gold"
onClick = {(e) => {
    e.stopPropagation();
    openModal();
}}
                                    >
    <Calendar size={ 16 } />
                                        Book with { member.name.split(' ')[0] }
</button>
</div>
</motion.div>
);
                    })}
</motion.div>
    </div>
    </section>
    );
}
