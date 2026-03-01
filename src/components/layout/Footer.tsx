'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronUp, Phone, Heart, Mail, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 400) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubscribed(true);
        // Reset after 3 seconds for demo purposes
        setTimeout(() => {
            setIsSubscribed(false);
        }, 3000);
    };

    return (
        <footer className= "relative bg-transparent" >
        {/* Scroll-to-Top Button */ }
        <AnimatePresence>
    {
        showScrollTop && (
            <motion.button
                        initial={ { opacity: 0, y: 20 } }
        animate = {{ opacity: 1, y: 0 }
    }
    exit = {{ opacity: 0, y: 20 }
}
onClick = { scrollToTop }
className = "fixed bottom-6 md:bottom-24 left-6 z-40 w-10 h-10 rounded-full bg-mocha-400 border border-champagne-300/20 flex items-center justify-center text-cream-100 hover:bg-champagne-300/20 hover:border-champagne-300/40 hover:scale-110 shadow-glass transition-all duration-300"
title = "Scroll to top"
    >
    <ChevronUp size={ 20 } />
        </motion.button>
                )}
</AnimatePresence>

    < div className = "bg-mocha-500 text-cream-100 pt-20 pb-12 relative overflow-hidden" >
        {/* Background Decorative Elements */ }
        < span className = "absolute right-[-2rem] top-[-2rem] font-serif text-[20rem] text-mocha-400/20 leading-none select-none pointer-events-none" >
            𝒮
            </span>
            < div className = "absolute bottom-0 left-[-10rem] w-[40rem] h-[40rem] bg-champagne-300/5 rounded-full blur-3xl pointer-events-none" > </div>

{/* Section 1: Main Content Grid */ }
<motion.div
                    initial={ { opacity: 0 } }
whileInView = {{ opacity: 1 }}
viewport = {{ once: true }}
className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-6 md:px-12 lg:px-20 relative z-10"
    >
    {/* Column 1: Brand */ }
    < motion.div
initial = {{ opacity: 0, y: 30 }}
whileInView = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.6, delay: 0 }}
viewport = {{ once: true }}
className = "flex flex-col text-center md:text-left"
    >
    <Link href="/" className = "font-serif text-4xl bg-gold-gradient text-transparent bg-clip-text mb-4 inline-block" >
        𝒮alon
        </Link>
        < div className = "w-12 h-px bg-gold my-4 mx-auto md:mx-0" > </div>
            < p className = "text-cream-200/70 text-sm font-light italic mb-4" >
                Luxury & Grace since 2012
                    </p>
                    < p className = "text-cream-100/50 text-sm leading-relaxed max-w-xs mx-auto md:mx-0" >
                        Pakistan's premier destination for hair, skin & bridal artistry. Where every visit is a ritual.
                            </p>

                            < div className = "mt-6 flex gap-3 justify-center md:justify-start" >
                                {/* Instagram */ }
                                < motion.a whileHover = {{ scale: 1.1, rotate: 5 }} whileTap = {{ scale: 0.95 }} href = "#" className = "w-10 h-10 rounded-xl bg-mocha-400/60 border border-champagne-300/10 flex items-center justify-center hover:bg-champagne-300/20 hover:border-champagne-300/30 transition-all duration-300" >
                                    <svg xmlns="http://www.w3.org/2000/svg" width = "18" height = "18" fill = "white" viewBox = "0 0 24 24" > <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /> </svg>
                                        </motion.a>
{/* Facebook */ }
<motion.a whileHover={ { scale: 1.1, rotate: 5 } } whileTap = {{ scale: 0.95 }} href = "#" className = "w-10 h-10 rounded-xl bg-mocha-400/60 border border-champagne-300/10 flex items-center justify-center hover:bg-champagne-300/20 hover:border-champagne-300/30 transition-all duration-300" >
    <svg xmlns="http://www.w3.org/2000/svg" width = "18" height = "18" fill = "white" viewBox = "0 0 24 24" > <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /> </svg>
        </motion.a>
{/* TikTok */ }
<motion.a whileHover={ { scale: 1.1, rotate: 5 } } whileTap = {{ scale: 0.95 }} href = "#" className = "w-10 h-10 rounded-xl bg-mocha-400/60 border border-champagne-300/10 flex items-center justify-center hover:bg-champagne-300/20 hover:border-champagne-300/30 transition-all duration-300" >
    <svg xmlns="http://www.w3.org/2000/svg" width = "18" height = "18" fill = "white" viewBox = "0 0 24 24" > <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.11 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.39-2.09 1.79-5.12 2.25-7.79 1.5-2.02-.56-3.8-1.92-4.75-3.83-1.11-2.22-1.16-4.9-.11-7.14.88-1.9 2.5-3.39 4.49-4.08 1.71-.6 3.59-.65 5.34-.34.01 1.35.01 2.71 0 4.06-1.14-.38-2.42-.32-3.48.24-.95.5-1.69 1.38-1.94 2.44-.24 1.05-.09 2.21.57 3.07.61.8 1.58 1.25 2.59 1.33 1.34.11 2.74-.38 3.54-1.39.81-1.01 1.11-2.36 1.1-3.69-.02-5.71 0-11.42-.02-17.13z" /> </svg>
        </motion.a>
{/* Pinterest */ }
<motion.a whileHover={ { scale: 1.1, rotate: 5 } } whileTap = {{ scale: 0.95 }} href = "#" className = "w-10 h-10 rounded-xl bg-mocha-400/60 border border-champagne-300/10 flex items-center justify-center hover:bg-champagne-300/20 hover:border-champagne-300/30 transition-all duration-300" >
    <svg xmlns="http://www.w3.org/2000/svg" width = "18" height = "18" fill = "white" viewBox = "0 0 24 24" > <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.184 0 7.437 2.979 7.437 6.953 0 4.156-2.617 7.501-6.257 7.501-1.22 0-2.367-.635-2.759-1.385 0 0-.602 2.296-.75 2.864-.225.867-.832 1.954-1.24 2.617 1.258.384 2.6.591 3.98.591 6.621 0 11.988-5.365 11.988-11.986 0-6.62-5.367-11.987-11.988-11.987z" /> </svg>
        </motion.a>
        </div>

{/* Google Rating */ }
<div className="mt-4 mx-auto md:mx-0 bg-mocha-400/50 border border-champagne-300/10 rounded-xl px-4 py-2 inline-flex items-center gap-2 max-w-fit" >
    <span>⭐⭐⭐⭐⭐</span>
        < span className = "text-cream-200 text-xs" > 4.9 on Google </span>
            </div>
            </motion.div>

{/* Column 2: Services */ }
<motion.div
                        initial={ { opacity: 0, y: 30 } }
whileInView = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.6, delay: 0.1 }}
viewport = {{ once: true }}
                    >
    <h4 className="text-xs tracking-[0.3em] uppercase text-champagne-300 mb-5 font-medium text-center md:text-left" >
        Our Services
            </h4>
            < ul className = "flex flex-col gap-3" >
            {
                [
                    "Hair Treatments & Styling",
                    "Skin Care & Facials",
                    "Bridal Packages",
                    "Nail Art Studio",
                    "Makeup Services",
                    "Threading & Waxing",
                    "Hair Color & Balayage",
                    "Keratin Treatments"
                ].map((service, i) => (
                    <li key= { i } >
                    <Link href="/services" className = "text-cream-100/60 text-sm font-light hover:text-champagne-200 hover:translate-x-1 transition-all duration-200 flex items-center gap-2 justify-center md:justify-start" >
                    <span className="text-gold opacity-70" >→</span> {service}
                    </Link>
                </li>
                ))
            }
                </ul>
                < div className = "text-center md:text-left mt-2" >
                    <Link href="/services" className = "text-gold text-xs hover:text-champagne-300 underline-offset-4 hover:underline" >
                        View All Services →
</Link>
    </div>
    </motion.div>

{/* Column 3: Locations */ }
<motion.div
                        initial={ { opacity: 0, y: 30 } }
whileInView = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.6, delay: 0.2 }}
viewport = {{ once: true }}
                    >
    <h4 className="text-xs tracking-[0.3em] uppercase text-champagne-300 mb-5 font-medium text-center md:text-left" >
        Find Us
            </h4>
            < div className = "flex flex-col gap-4" >
            {
                [
                    { name: "DHA Phase V", address: "Plot 23, Lane 5, Phase V", dot: "bg-gold" },
                    { name: "Clifton Block 9", address: "Do Darya Road, Clifton", dot: "bg-blush-400" },
                    { name: "Gulshan-e-Iqbal", address: "Block 13-D, University Road", dot: "bg-green-500" },
                    { name: "Defence Phase II", address: "Street 4, Phase II", dot: "bg-champagne-300" }
                ].map((loc, i) => (
                    <div key= { i } className = "flex flex-col justify-center items-center md:items-start group" >
                    <div className="text-cream-100/80 text-sm font-medium flex items-center gap-2" >
                <span className={`w-2 h-2 rounded-full ${loc.dot}`} > </span>
{ loc.name }
</div>
    < p className = "text-cream-100/40 text-xs leading-relaxed ml-0 md:ml-4 text-center md:text-left mt-1" >
        { loc.address }
        </p>
        < a href = "#locations" className = "text-champagne-300/60 text-xs hover:text-champagne-300 ml-0 md:ml-4 mt-1" >
            Get Directions →
</a>
    </div>
                            ))}
</div>
    </motion.div>

{/* Column 4: Connect */ }
<motion.div
                        initial={ { opacity: 0, y: 30 } }
whileInView = {{ opacity: 1, y: 0 }}
transition = {{ duration: 0.6, delay: 0.3 }}
viewport = {{ once: true }}
                    >
    <h4 className="text-xs tracking-[0.3em] uppercase text-champagne-300 mb-5 font-medium text-center md:text-left" >
        Get In Touch
            </h4>

            < div className = "flex flex-col gap-4 items-center md:items-start" >
                {/* Phone */ }
                < a href = "tel:+923001234567" className = "flex items-center gap-2 group" >
                    <Phone size={ 16 } className = "text-gold" />
                        <span className="text-cream-100/70 text-sm group-hover:text-cream-100 transition-colors" > +92 300 1234567 </span>
                            </a>

{/* WhatsApp */ }
<a href="https://wa.me/923001234567" target = "_blank" rel = "noreferrer" className = "flex items-center gap-2 group" >
    <span className="w-2 h-2 rounded-full bg-green-500" > </span>
        < span className = "text-green-400 text-sm group-hover:text-green-300 transition-colors" > Chat on WhatsApp </span>
            </a>

{/* Email */ }
<a href="mailto:hello@salon.pk" className = "flex items-center gap-2 group" >
    <Mail size={ 16 } className = "text-champagne-300" />
        <span className="text-cream-100/70 text-sm group-hover:text-cream-100 transition-colors" > hello@salon.pk</span>
            </a>

{/* Hours */ }
<div className="mt-2 flex items-start gap-2" >
    <Clock size={ 16 } className = "text-gold mt-1 shrink-0" />
        <div className="text-cream-100/70 text-sm flex flex-col items-center md:items-start" >
            <span>Mon–Sat: 10AM – 9PM </span>
                < span className = "text-cream-100/50 mt-1" > Sunday: 12PM – 7PM </span>
                    </div>
                    </div>
                    </div>

{/* Newsletter */ }
<div className="mt-8" >
    <label className="block text-cream-100/60 text-xs uppercase tracking-wider mb-3 text-center md:text-left" >
        Get beauty tips & exclusive offers
            </label>
{
    isSubscribed ? (
        <motion.div
                                    initial= {{ opacity: 0, y: 10 }
}
animate = {{ opacity: 1, y: 0 }}
className = "bg-mocha-400/50 border border-green-500/30 rounded-xl px-4 py-2.5 flex items-center justify-center gap-2 text-green-400 text-sm"
    >
                                    ✓ Subscribed!
    </motion.div>
                            ) : (
    <form onSubmit= { handleSubscribe } className = "flex flex-col sm:flex-row md:flex-row gap-2" >
        <input
                                        type="email"
required
placeholder = "Your email address"
className = "flex-1 bg-mocha-400/50 border border-champagne-300/10 rounded-xl px-4 py-2.5 text-cream-100 placeholder-mocha-200/50 text-sm focus:border-gold focus:outline-none transition-colors"
    />
    <button
                                        type="submit"
className = "bg-gold-gradient text-white rounded-xl px-4 py-2.5 text-sm font-medium hover:opacity-90 flex-shrink-0 flex items-center justify-center gap-2 transition-opacity"
    >
    Join < ArrowRight size = { 14} />
        </button>
        </form>
                            )}
</div>
    </motion.div>
    </motion.div>
    </div>

{/* Section 2: Middle Divider Strip */ }
<div 
                className="w-full h-px"
style = {{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.3) 20%, rgba(201,168,76,0.6) 50%, rgba(201,168,76,0.3) 80%, transparent 100%)' }}
            > </div>

{/* Section 3: Bottom Bar */ }
<div className="bg-mocha-500 px-6 md:px-12 lg:px-20 py-6 relative z-10 w-full" >
    <div className="flex flex-col md:flex-row items-center justify-between gap-4" >
        <p className="text-cream-100/30 text-xs font-light text-center md:text-left" >
                        © 2026 Daniyal.All rights reserved.
                    </p>

    < div className = "flex flex-wrap items-center justify-center gap-4 md:gap-6" >
        <Link href="/privacy" className = "text-cream-100/30 text-xs hover:text-cream-100/60 transition-colors" > Privacy Policy </Link>
            < span className = "text-cream-100/20" >·</span>
                < Link href = "/terms" className = "text-cream-100/30 text-xs hover:text-cream-100/60 transition-colors" > Terms of Service </Link>
                    < span className = "text-cream-100/20" >·</span>
                        < Link href = "/refunds" className = "text-cream-100/30 text-xs hover:text-cream-100/60 transition-colors" > Refund Policy </Link>
                            </div>

                            < p className = "text-cream-100/30 text-xs flex items-center justify-center gap-1" >
                                Made with <Heart size= { 12} className = "text-blush-300 fill-blush-300" /> in Karachi, Pakistan
                                    </p>
                                    </div>
                                    </div>
                                    </footer>
    );
}
