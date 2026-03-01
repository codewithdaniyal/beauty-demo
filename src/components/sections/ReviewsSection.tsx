'use client';

import { motion, useAnimationFrame } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, MapPin } from 'lucide-react';

const reviews = [
    { name: 'Mehreen A.', location: 'DHA', service: 'Bridal Package', rating: 5, text: 'Absolutely magical experience! My wedding look was beyond perfect. Sana and her team made me feel like a queen.', avatar: null, date: '2 days ago' },
    { name: 'Sobia K.', location: 'Clifton', service: 'Hair Color', rating: 5, text: 'Best balayage in Karachi, hands down. The color looks so natural and exactly what I wanted.', avatar: null, date: '1 week ago' },
    { name: 'Zara S.', location: 'Bahria Town', service: 'HydraFacial', rating: 5, text: 'My skin has never glowed this much. The esthetician was so knowledgeable and the spa ambiance is pure luxury.', avatar: null, date: '2 weeks ago' },
    { name: 'Amnah R.', location: 'PECHS', service: 'Manicure & Pedicure', rating: 4, text: 'Very relaxing experience. The nail art is immaculate and the staff is extremely courteous. Highly recommend!', avatar: null, date: '3 weeks ago' },
    { name: 'Fatima H.', location: 'KDA', service: 'Party Makeup', rating: 5, text: 'They understood exactly what I wanted. Glamorous but not overdone. The makeup lasted all night through the summer heat!', avatar: null, date: '1 month ago' },
    { name: 'Hira M.', location: 'Gulshan', service: 'Keratin Treatment', rating: 5, text: 'Transformed my frizzy hair completely. The salon uses top-tier products and the results speak for themselves.', avatar: null, date: '1 month ago' },
];

export default function ReviewsSection() {
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const xPosRef = useRef(0);

    // Duplicating the reviews to create a seamless infinite loop
    const doubledReviews = [...reviews, ...reviews];

    useAnimationFrame((t, delta) => {
        if (!isHovered && scrollRef.current && containerRef.current) {
            // Speed factor: pixels per millisecond
            const speed = 0.05;
            xPosRef.current -= speed * delta;

            // Calculate when to reset
            // Assuming the first half of the children take up 50% of the scroll width
            const halfWidth = scrollRef.current.scrollWidth / 2;

            if (Math.abs(xPosRef.current) >= halfWidth) {
                xPosRef.current = 0; // Reset seamless loop
            }

            scrollRef.current.style.transform = `translateX(${xPosRef.current}px)`;
        }
    });

    return (
        <section id= "reviews" className = "bg-gradient-to-b from-cream-100 to-warmwhite py-24 md:py-32 overflow-hidden" >
            <div className="container mx-auto px-4 md:px-8 mb-16" >
                {/* Header */ }
                < motion.div
    initial = {{ opacity: 0, y: 20 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-100px' }}
className = "text-center"
    >
    <h2 className="font-serif text-5xl md:text-6xl text-mocha-500 mb-6 font-light" >
        What Our < span className = "italic text-gold" > Clients Say </span>
            </h2>
            < div className = "flex flex-col items-center gap-3" >
                <div className="flex gap-1 text-gold" >
                {
                    [1, 2, 3, 4, 5].map((star) => (
                        <Star key= { star } size = { 24} fill = "currentColor" strokeWidth = { 0} />
                            ))
                }
                    </div>
                    < p className = "text-mocha-300 text-lg font-medium" > 10,000 + Happy Clients </p>
                        </div>
                        </motion.div>
                        </div>

{/* Carousel */ }
<div 
                className="relative w-full overflow-hidden flex"
ref = { containerRef }
onMouseEnter = {() => setIsHovered(true)}
onMouseLeave = {() => setIsHovered(false)}
onTouchStart = {() => setIsHovered(true)}
onTouchEnd = {() => setIsHovered(false)}
            >
    {/* Gradient Fades for edges */ }
    < div className = "absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-cream-100 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-warmwhite to-transparent z-10 pointer-events-none" />

            <div 
                    ref={ scrollRef }
className = "flex gap-6 px-4 md:px-8"
style = {{ width: 'max-content' }}
                >
{
    doubledReviews.map((review, index) => (
        <div 
                            key= {`${review.name}-${index}`}
className = "bg-white rounded-3xl p-6 md:p-8 shadow-card border border-champagne-100 min-w-[320px] md:min-w-[380px] max-w-[380px] flex flex-col hover:shadow-gold transition-shadow duration-300"
    >
    <div className="flex items-center gap-4 mb-4" >
        {/* Avatar */ }
        < div className = "w-12 h-12 rounded-full bg-gradient-to-br from-blush-300 to-cream-200 flex items-center justify-center shrink-0" >
            <span className="font-serif text-xl text-mocha-500" > { review.name.charAt(0) } </span>
                </div>

                < div >
                <h4 className="font-medium text-mocha-500 text-lg" > { review.name } </h4>
                    < div className = "flex items-center gap-2 text-mocha-200 text-xs" >
                        <span className="flex items-center gap-0.5" > <MapPin size={ 10 } /> {review.location}</span >
                            <span>•</span>
                                < span className = "text-gold font-medium" > { review.service } </span>
                                    </div>
                                    </div>
                                    </div>

{/* Rating */ }
<div className="flex gap-1 mb-4 text-gold shrink-0" >
{
    [...Array(5)].map((_, i) => (
        <Star 
                                        key= { i } 
                                        size = { 14} 
                                        fill = { i<review.rating ? "currentColor" : "none" } 
                                        strokeWidth = { i<review.rating ? 0 : 1 }
        />
                                ))
}
    </div>

{/* Review Text */ }
<p className="text-mocha-300 text-sm leading-relaxed italic mb-6 grow" >
                                & quot; { review.text }& quot;
</p>

{/* Footer */ }
<div className="flex items-center justify-between mt-auto" >
    <div className="flex items-center gap-1 text-green-600 text-[10px] font-semibold tracking-wider uppercase bg-green-50 px-2 py-1 rounded-full" >
        <svg className="w-3 h-3" fill = "none" viewBox = "0 0 24 24" stroke = "currentColor" >
            <path strokeLinecap="round" strokeLinejoin = "round" strokeWidth = { 2} d = "M5 13l4 4L19 7" />
                </svg>
                                    Verified Review
    </div>
    < span className = "text-mocha-200 text-xs" > { review.date } </span>
        </div>
        </div>
                    ))}
</div>
    </div>
    </section>
    );
}
