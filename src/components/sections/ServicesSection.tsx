'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useBookingStore } from '@/store/useBookingStore';
import { Scissors, Palette, Smile, Hand, Sparkles, Leaf } from 'lucide-react';

const CATEGORIES = ['All', 'Hair', 'Skin Care', 'Bridal', 'Nails', 'Makeup'];

const CARDS = [
  {
    id: '1',
    title: 'Hair Transformation',
    category: 'Hair',
    duration: '120 min',
    price: 'From Rs 15,000',
    slots: 10,
    span: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2',
    image: '/images/Hair Transformation.png',
    gradient: 'from-transparent to-mocha-500/90',
    bgClass: 'bg-mocha-300'
  },
  {
    id: '2',
    title: 'Facial & Glow',
    category: 'Skin Care',
    duration: '60 min',
    price: 'Rs 8,000',
    slots: 2,
    span: 'col-span-1 row-span-1',
    image: '/images/facial&glow.jpeg',
    gradient: 'from-transparent to-mocha-500/80',
    bgClass: 'bg-blush-300'
  },
  {
    id: '3',
    title: 'Bridal Package',
    category: 'Bridal',
    duration: '240 min',
    price: 'Rs 50,000+',
    slots: 8,
    span: 'col-span-1 row-span-1',
    image: '/images/Bridal Package.jpeg',
    gradient: 'from-transparent to-mocha-500/80',
    bgClass: 'bg-champagne-300'
  },
  {
    id: '4',
    title: 'Nail Art Studio',
    category: 'Nails',
    duration: '45 min',
    price: 'Rs 3,500',
    slots: 10,
    span: 'col-span-1 md:col-span-2 row-span-1',
    image: '/images/nail art studio.jpeg',
    gradient: 'from-transparent to-mocha-500/80',
    bgClass: 'bg-mocha-200'
  },
  {
    id: '5',
    title: 'Threading & Waxing',
    category: 'Skin Care',
    duration: '30 min',
    price: 'Rs 1,500',
    slots: 4,
    span: 'col-span-1 row-span-1',
    image: '/images/Threading & Waxing.jpeg',
    gradient: 'from-transparent to-mocha-500/80',
    bgClass: 'bg-blush-200'
  },
  {
    id: '6',
    title: 'Skincare Ritual',
    category: 'Skin Care',
    duration: '90 min',
    price: 'Rs 12,000',
    slots: 10,
    span: 'col-span-1 row-span-2',
    image: '/images/Skincare Ritual.jpeg',
    gradient: 'from-transparent to-mocha-500/90',
    bgClass: 'bg-cream-300'
  }
];

const ADD_ONS = [
  { id: 'a1', icon: <Scissors size={ 28} strokeWidth = { 1.5} className = "text-gold" />, name: 'Eyebrow Threading', price: 'Rs 500' },
{ id: 'a2', icon: <Palette size={ 28 } strokeWidth = { 1.5} className = "text-gold" />, name: 'Lip Color', price: 'Rs 1,000' },
{ id: 'a3', icon: <Smile size={ 28 } strokeWidth = { 1.5} className = "text-gold" />, name: 'Head Massage', price: 'Rs 2,000' },
{ id: 'a4', icon: <Hand size={ 28 } strokeWidth = { 1.5} className = "text-gold" />, name: 'Nail Polish Change', price: 'Rs 800' },
{ id: 'a5', icon: <Sparkles size={ 28 } strokeWidth = { 1.5} className = "text-gold" />, name: 'Glow Mask', price: 'Rs 1,500' },
{ id: 'a6', icon: <Leaf size={ 28 } strokeWidth = { 1.5} className = "text-gold" />, name: 'Aloe Vera Wrap', price: 'Rs 2,500' }
];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { openModal, setCategory } = useBookingStore();

  const filteredCards = activeCategory === 'All'
    ? CARDS
    : CARDS.filter(card => card.category === activeCategory);

  const handleBookNow = (category: string) => {
    setCategory(category.toLowerCase());
    openModal();
  };

  return (
    <section id= "services" className = "bg-cream-50 py-24 md:py-32 overflow-hidden" >
      <div className="container mx-auto px-4 md:px-8" >
        {/* Section Header */ }
        < motion.div
  initial = {{ opacity: 0, y: 20 }
}
whileInView = {{ opacity: 1, y: 0 }}
viewport = {{ once: true, margin: '-100px' }}
className = "text-center mb-16"
  >
  <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4 font-medium" > OUR EXPERTISE </p>
    < h2 className = "font-serif text-5xl md:text-6xl text-mocha-500 mb-6 font-light" >
      Services Crafted < span className = "italic text-gold" >for You </span>
        </h2>
        < p className = "text-mocha-200 text-lg max-w-lg mx-auto" >
        From everyday elegance to bridal grandeur, every service is a ritual.
                    </p>
          </motion.div>

{/* Category Filter */ }
<div className="flex overflow-x-auto scrollbar-hide mb-12 py-2 gap-3 justify-start md:justify-center px-4 -mx-4 md:px-0 md:mx-0" >
{
  CATEGORIES.map((cat) => (
    <button
                            key= { cat }
                            onClick = {() => setActiveCategory(cat)}
className = {`relative rounded-full px-5 py-2 text-sm font-medium transition-all whitespace-nowrap ${activeCategory === cat
  ? 'text-white shadow-gold'
  : 'border border-champagne-200 text-mocha-300 hover:border-gold'
  }`}
                        >
  { activeCategory === cat && (
    <motion.div
                                    layoutId="activeCategory"
className = "absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-dark rounded-full"
transition = {{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
<span className="relative z-10" > { cat } </span>
  </button>
                    ))}
</div>

{/* Organic Bento Grid */ }
<motion.div 
                    layout
className = "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]"
  >
  <AnimatePresence mode="popLayout" >
  {
    filteredCards.map((card, index) => (
      <motion.div
                                layout
                                key = { card.id }
                                initial = {{ opacity: 0, y: 20, scale: 0.98 }}
whileInView = {{ opacity: 1, y: 0, scale: 1 }}
exit = {{ opacity: 0, scale: 0.95 }}
transition = {{
  type: "spring",
    stiffness: 300,
      damping: 30,
        delay: index * 0.1
}}
viewport = {{ once: true, margin: '-50px' }}
onClick = {() => handleBookNow(card.category)}
className = {`group relative rounded-[2rem] overflow-hidden cursor-pointer ${card.span} ${card.bgClass}`}
                            >
  <div className={ `absolute inset-0 bg-gradient-to-t ${card.gradient} z-10` } />

    < div className = "absolute inset-0 z-0 bg-warmwhite" >
      <Image 
                                        src={ card.image }
alt = { card.title }
fill
className = "object-cover transition-transform duration-700 group-hover:scale-[1.05] opacity-80 mix-blend-multiply"
unoptimized
  />
  </div>

{/* Content */ }
<div className="absolute inset-0 z-20 p-6 flex flex-col justify-end transition-transform duration-300 group-hover:-translate-y-2" >
  {/* Top badges */ }
  < div className = "absolute top-6 left-6 flex flex-col items-start gap-2" >
    <span className="bg-champagne-100/30 backdrop-blur-md border border-white/10 text-champagne-100 text-xs px-3 py-1.5 rounded-full font-medium tracking-wide shadow-sm" >
      { card.category }
      </span>
      </div>

{
  card.slots < 5 && (
    <div className="absolute top-4 right-4 bg-red-500/90 text-white text-xs px-3 py-1.5 rounded-full font-medium shadow-lg flex items-center gap-2" >
      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        { card.slots } slots left today
          </div>
                                    )
}

<div>
  <h3 className="font-serif text-xl md:text-2xl text-white mb-2 leading-tight" >
    { card.title }
    </h3>
    < div className = "flex items-center gap-4 text-champagne-200/80 text-sm font-light" >
      <span>{ card.duration } </span>
      < span className = "w-1 h-1 rounded-full bg-gold" />
        <span className="font-medium" > { card.price } </span>
          </div>
          </div>

{/* Hover Button */ }
<div className="absolute left-6 right-6 bottom-[-24px] opacity-0 group-hover:opacity-100 transition-all duration-300" >
  <span className="inline-flex items-center gap-2 text-white font-medium text-sm group-hover:text-gold transition-colors" >
    Book Now
      < span className = "transform transition-transform group-hover:translate-x-1" >→</span>
        </span>
        </div>
        </div>
        </motion.div>
                        ))}
</AnimatePresence>
  </motion.div>

{/* Horizontal Scroll Strip */ }
<div className="mt-20" >
  <h3 className="text-mocha-500 font-serif text-2xl mb-6 px-4 md:px-0 text-center md:text-left" > Popular Add - Ons </h3>
    < div className = "flex overflow-x-auto gap-4 pb-8 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory scrollbar-hide" >
    {
      ADD_ONS.map((addon) => (
        <div 
                                key= { addon.id }
                                className = "group snap-start min-w-[160px] bg-blush-100/50 hover:bg-white border border-champagne-200/50 rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-card hover:-translate-y-1 cursor-pointer"
                                onClick = {() => handleBookNow('all')}
      >
      <div className="w-14 h-14 mb-4 rounded-full bg-white shadow-sm border border-blush-200 flex flex-col items-center justify-center text-gold group-hover:scale-110 group-hover:shadow-md transition-all duration-300" >
        { addon.icon }
        </div>
        < h4 className = "text-mocha-500 font-medium text-sm mb-1" > { addon.name } </h4>
          < span className = "text-mocha-400 text-xs font-medium tracking-wide" > { addon.price } </span>
            </div>
                        ))}
</div>
  </div>
  </div>
  </section>
    );
}
