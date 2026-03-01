'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { Calendar, ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    },
};

export default function HeroSection() {
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const videoY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const contentY = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section 
      ref= { containerRef }
    className = "relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-mocha-500"
        >
        {/* 1. Video Background Layer */ }
        < motion.div
    style = {{ y: videoY }
}
className = "absolute inset-0 w-full h-full z-0"
    >
    <div className="absolute inset-0 bg-gradient-to-br from-mocha-400 via-mocha-300 to-blush-400" />
        <video
          autoPlay
muted
loop
playsInline
className = "absolute inset-0 w-full h-full object-cover opacity-60"
    >
    <source src="/videos/hero-salon.mp4" type = "video/mp4" />
        </video>
        </motion.div>

{/* 2. Overlay Layer */ }
<div 
        className="absolute inset-0 z-[1] mix-blend-multiply transition-opacity duration-700"
style = {{
    background: 'linear-gradient(180deg, rgba(61,36,22,0.2) 0%, rgba(61,36,22,0.5) 50%, rgba(61,36,22,0.75) 100%)'
}}
      />
    < div className = "absolute inset-0 z-[1] bg-blush-500/10 mix-blend-multiply pointer-events-none" />

        {/* 3. Decorative golden grain texture overlay */ }
        < div
className = "absolute inset-0 z-[2] opacity-20 pointer-events-none"
style = {{
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        mixBlendMode: 'overlay',
        }}
      />

{/* CONTENT */ }
<motion.div 
        style={ { opacity: contentOpacity, y: contentY } }
className = "relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center text-center pt-20 pb-32"
    >
    <motion.div
          variants={ containerVariants }
initial = "hidden"
animate = "visible"
className = "flex flex-col items-center space-y-6 md:space-y-8"
    >
    {/* A. Top badge */ }
    < motion.div
variants = { itemVariants }
className = "px-6 py-2 rounded-full border border-champagne-300/60 bg-champagne-100/10 backdrop-blur-sm"
    >
    <span className="text-champagne-200 text-[10px] md:text-xs tracking-[0.25em] uppercase font-light" >
              ✦ Pakistan & apos;s Premier Luxury Beauty Experience ✦
</span>
    </motion.div>

{/* B. Main headline */ }
<motion.h1 
            variants={ itemVariants }
className = "flex flex-col font-serif font-light tracking-tight leading-[0.9] text-cream-100"
    >
    <span className="text-5xl md:text-7xl lg:text-8xl" > Where Beauty </span>
        < span className = "text-5xl md:text-7xl lg:text-8xl mt-2 md:mt-4" > Meets </span>
            < span className = "text-6xl md:text-8xl lg:text-9xl italic font-medium gold-text pt-4 pb-2" > 𝒢race </span>
                </motion.h1>

{/* C. Subheadline */ }
<motion.p 
            variants={ itemVariants }
className = "max-w-xl text-cream-200/80 text-lg md:text-xl font-light leading-relaxed"
    >
    Expert hair, skin & bridal services across 4 premium locations in Karachi
        </motion.p>

{/* D. CTA Row */ }
<motion.div 
            variants={ itemVariants }
className = "flex flex-wrap items-center justify-center gap-4 mt-6 md:mt-10"
    >
    <Link 
              href="/book"
className = "group relative overflow-hidden btn-primary flex items-center gap-3 px-8 py-4 text-base shadow-gold"
    >
    <div className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out skew-x-12" />
        <Calendar size={ 18 } />
            < span > Book Your Session </span>
                </Link>
                < Link
href = "/services"
className = "flex items-center gap-3 border-2 border-cream-100/60 text-cream-100 rounded-full px-8 py-4 hover:bg-cream-100/10 backdrop-blur-sm transition-all duration-300 text-base"
    >
    <span>Explore Services </span>
        < ArrowRight size = { 18} />
            </Link>
            </motion.div>

{/* E. Floating stats bar */ }
<motion.div 
            variants={ itemVariants }
className = "mt-16 md:mt-24 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 md:px-12 py-6 flex items-center justify-center divide-x divide-white/20"
    >
    <div className="px-4 md:px-8 text-center" >
        <span className="block font-serif text-2xl md:text-3xl text-champagne-200" > 12 + </span>
            < span className = "block text-[10px] md:text-xs text-cream-200/70 uppercase tracking-widest mt-1" > Years Experience </span>
                </div>
                < div className = "px-4 md:px-8 text-center" >
                    <span className="block font-serif text-2xl md:text-3xl text-champagne-200" > 4 </span>
                        < span className = "block text-[10px] md:text-xs text-cream-200/70 uppercase tracking-widest mt-1" > Locations </span>
                            </div>
                            < div className = "px-4 md:px-8 text-center" >
                                <span className="block font-serif text-2xl md:text-3xl text-champagne-200" > 10K + </span>
                                    < span className = "block text-[10px] md:text-xs text-cream-200/70 uppercase tracking-widest mt-1" > Happy Clients </span>
                                        </div>
                                        </motion.div>
                                        </motion.div>
                                        </motion.div>

{/* F. Scroll indicator */ }
<motion.div 
        initial={ { opacity: 0, y: -20 } }
animate = {{ opacity: 1, y: 0 }}
transition = {{ delay: 2, duration: 1 }}
className = "absolute bottom-12 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 pointer-events-none hidden sm:flex"
    >
    <div className="w-[1px] h-12 bg-gradient-to-b from-gold/80 to-transparent" />
        <span className="text-[10px] text-cream-200/40 tracking-[0.3em] uppercase" > Scroll </span>
            < motion.div
animate = {{ y: [0, 8, 0] }}
transition = {{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
    <ChevronDown className="text-cream-200/60 w-5 h-5" />
        </motion.div>
        </motion.div>

{/* MOBILE STICKY BOOKING BAR */ }
<div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-mocha-500/95 backdrop-blur-md border-t border-gold/30 flex safe-pb" >
    <Link 
          href="/book"
className = "flex-1 flex items-center justify-center gap-2 bg-gold text-white font-medium py-5 text-base"
    >
    <Calendar size={ 18 } />
        < span > Book Now </span>
            </Link>
            < a
href = "https://wa.me/yournumber"
target = "_blank"
rel = "noopener noreferrer"
className = "flex-1 flex items-center justify-center gap-2 bg-green-600 text-white font-medium py-5 text-base"
    >
    <MessageCircle size={ 18 } />
        < span > WhatsApp </span>
        </a>
        </div>
        </section>
  );
}
