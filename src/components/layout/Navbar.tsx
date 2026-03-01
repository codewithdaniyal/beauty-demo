'use client';

import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useBookingStore } from '@/store/useBookingStore';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Team', href: '/team' },
    { name: 'Locations', href: '/locations' },
    { name: 'Gallery', href: '/gallery' },
];

const locations = ['DHA Phase V', 'Clifton', 'Gulshan', 'Defence'];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState(locations[0]);
    const { openModal } = useBookingStore();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <>
        <motion.nav
        className= {`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
            ? 'backdrop-blur-md bg-cream-50/80 border-b border-champagne-100/50 shadow-glass py-3'
            : 'bg-transparent py-5'
            }`
}
      >
    <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between" >

        {/* Left: Logo & Tagline */ }
        < div className = "flex flex-col" >
            <Link href="/" className = "font-serif text-2xl gold-text" >
                𝒮alon
                </Link>
                < span className = "text-[10px] sm:text-xs font-light tracking-widest text-mocha-400 mt-1 uppercase" >
                    Luxury & Grace
                    </span>
                    </div>

{/* Center: Nav links (hidden on mobile, flex on lg) */ }
<div className="hidden lg:flex items-center space-x-8" >
{
    navLinks.map((link) => (
        <Link
                key= { link.name }
                href = { link.href }
                className = "text-sm font-light tracking-widest uppercase text-mocha-300 hover:text-gold transition-colors duration-300"
        >
        { link.name }
        </Link>
    ))
}
    </div>

{/* Right: Actions */ }
<div className="flex items-center space-x-4" >

    {/* Location Selector */ }
    < div className = "relative hidden md:block" >
        <button
                onClick={ () => setLocationDropdownOpen(!locationDropdownOpen) }
className = "flex items-center space-x-1 text-xs text-mocha-200 border border-champagne-200 rounded-full px-3 py-1.5 hover:bg-champagne-100/30 transition-colors"
    >
    <span>📍 { selectedLocation } </span>
        < ChevronDown className = "w-3 h-3" />
            </button>

            <AnimatePresence>
{
    locationDropdownOpen && (
        <motion.div
                    initial={ { opacity: 0, y: 10 } }
    animate = {{ opacity: 1, y: 0 }
}
exit = {{ opacity: 0, y: 10 }}
className = "absolute top-full mt-2 right-0 w-40 bg-white border border-champagne-100 rounded-xl shadow-card overflow-hidden z-50 py-1"
    >
{
    locations.map((loc) => (
        <button
                        key= { loc }
                        onClick = {() => {
        setSelectedLocation(loc);
                          setLocationDropdownOpen(false);
    }}
className = {`w-full text-left px-4 py-2 text-xs hover:bg-cream-50 transition-colors ${selectedLocation === loc ? 'font-medium text-mocha-500 bg-cream-50' : 'text-mocha-300'
    }`}
                      >
    { loc }
    </button>
                    ))}
</motion.div>
                )}
</AnimatePresence>
    </div>

{/* Book Now Button */ }
<button
    onClick={ () => openModal() }
className = "hidden sm:inline-block px-5 py-2 text-sm font-medium tracking-wide text-white bg-gold-gradient rounded-full hover:scale-105 hover:shadow-gold transition-all duration-300"
    >
    Book Now
        </button>

{/* Mobile Hamburger Menu */ }
<button
              className="lg:hidden p-2 text-mocha-500"
onClick = {() => setMobileMenuOpen(true)}
            >
    <Menu className="w-6 h-6" />
        </button>
        </div>
        </div>
        </motion.nav>

{/* Mobile Drawer (Sheet-style) */ }
<AnimatePresence>
    { mobileMenuOpen && (
        <motion.div
            initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
exit = {{ opacity: 0 }}
className = "fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden"
onClick = {() => setMobileMenuOpen(false)}
          >
    <motion.div
              initial={ { x: '100%' } }
animate = {{ x: 0 }}
exit = {{ x: '100%' }}
transition = {{ type: 'spring', damping: 25, stiffness: 200 }}
className = "absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-cream-50 shadow-2xl flex flex-col pt-20 px-6 pb-6"
onClick = {(e) => e.stopPropagation()}
            >
    {/* Close Button */ }
    < button
className = "absolute top-6 right-6 p-2 text-mocha-400 hover:text-mocha-500 bg-white shadow-sm rounded-full"
onClick = {() => setMobileMenuOpen(false)}
              >
    <X className="w-5 h-5" />
        </button>

{/* Mobile Location Details */ }
<div className="mb-8 pb-6 border-b border-champagne-200" >
    <p className="text-xs text-mocha-300 uppercase tracking-widest mb-3" > Current Location </p>
        < div className = "relative" >
            <button
                    onClick={ () => setLocationDropdownOpen(!locationDropdownOpen) }
className = "flex items-center justify-between w-full text-sm text-mocha-500 border border-champagne-300 bg-white rounded-lg px-4 py-2"
    >
    <span>📍 { selectedLocation } </span>
        < ChevronDown className = "w-4 h-4" />
            </button>

            <AnimatePresence>
{
    locationDropdownOpen && (
        <motion.div
                        initial={ { opacity: 0, y: -5 } }
    animate = {{ opacity: 1, y: 0 }
}
exit = {{ opacity: 0, y: -5 }}
className = "absolute top-full mt-1 left-0 right-0 bg-white border border-champagne-200 rounded-lg shadow-sm overflow-hidden z-50 py-1"
    >
{
    locations.map((loc) => (
        <button
                            key= { loc }
                            onClick = {() => {
        setSelectedLocation(loc);
                              setLocationDropdownOpen(false);
    }}
className = {`w-full text-left px-4 py-2 text-sm hover:bg-cream-50 transition-colors border-b border-cream-100 last:border-b-0 ${selectedLocation === loc ? 'font-medium text-mocha-500 bg-cream-50' : 'text-mocha-400'
    }`}
                          >
    { loc }
    </button>
                        ))}
</motion.div>
                    )}
</AnimatePresence>
    </div>
    </div>

{/* Links */ }
<div className="flex flex-col space-y-6 flex-grow overflow-y-auto pb-6" >
{
    navLinks.map((link) => (
        <Link
                    key= { link.name }
                    href = { link.href }
                    onClick = {() => setMobileMenuOpen(false)}
className = "text-2xl font-serif text-mocha-500 hover:text-gold transition-colors"
    >
    { link.name }
    </Link>
                ))}
</div>

{/* CTA */ }
<div className="mt-auto pt-4 relative z-0" >
    <button
        onClick={
    () => {
        setMobileMenuOpen(false);
        openModal();
    }
}
className = "w-full flex justify-center items-center py-4 px-6 text-white font-medium tracking-widest uppercase bg-gold-gradient rounded-full shadow-gold hover:scale-105 transition-transform"
    >
    Book Appointment
        </button>
        </div>
        </motion.div>
        </motion.div>
        )}
</AnimatePresence>
    </>
  );
}
