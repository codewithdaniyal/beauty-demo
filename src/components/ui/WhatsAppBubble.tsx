'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function WhatsAppBubble() {
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = () => {
        window.open('https://wa.me/923001234567?text=Hi! I would like to book a service', '_blank');
    };

    return (
        <div className= "fixed bottom-6 right-6 md:bottom-6 z-50 flex items-center justify-end" >
        {/* Tooltip */ }
        < motion.div
    initial = {{ opacity: 0, x: 20 }
}
animate = {{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
transition = {{ duration: 0.2 }}
className = "mr-4 bg-white rounded-2xl shadow-card px-4 py-3 border-l-4 border-gold pointer-events-none hidden md:block" // Hidden on mobile for simplicity, but can adjust if needed
    >
    <div className="flex flex-col" >
        <span className="font-bold text-mocha-500 text-sm" > Chat with us </span>
        < span className = "text-mocha-300 text-xs" > Usually replies in minutes </span>
            </div>
            </motion.div>

{/* Bubble */ }
<div className="relative" >
    {/* Pulse Rings */ }
    < div className = "absolute inset-0 rounded-full bg-green-400/30 animate-ping opacity-75" style = {{ animationDuration: '2s' }}> </div>
        < div className = "absolute inset-0 rounded-full bg-green-400/20 animate-ping opacity-75" style = {{ animationDuration: '2.5s', animationDelay: '0.5s' }}> </div>

{/* Main Button */ }
<button
                    onClick={ handleClick }
onMouseEnter = {() => setIsHovered(true)}
onMouseLeave = {() => setIsHovered(false)}
className = "relative w-14 h-14 rounded-full flex items-center justify-center animate-float hover:scale-110 transition-transform duration-300"
style = {{
    background: 'linear-gradient(135deg, #25D366, #128C7E)',
        boxShadow: '0 8px 30px rgba(37, 211, 102, 0.4)'
}}
title = "Chat on WhatsApp"
    >
    <svg
                        xmlns="http://www.w3.org/2000/svg"
viewBox = "0 0 24 24"
width = "28"
height = "28"
fill = "white"
    >
    <path d="M12.031 21.011c-1.503 0-2.966-.381-4.288-1.1L3.5 21l1.11-4.135a9.043 9.043 0 01-1.423-4.834c0-4.99 4.058-9.047 9.048-9.047 4.989 0 9.047 4.057 9.047 9.047 0 4.99-4.058 9.047-9.047 9.047zm0-16.592c-4.162 0-7.545 3.383-7.545 7.545 0 1.328.347 2.628 1.008 3.774l-.66 2.454 2.515-.659a7.514 7.514 0 003.682.963c4.162 0 7.545-3.383 7.545-7.545 0-4.162-3.383-7.545-7.545-7.545zm4.072 10.32c-.223-.112-1.32-.653-1.523-.728-.204-.075-.353-.111-.5.111-.15.223-.574.728-.704.877-.13.149-.26.168-.484.056-1.55-.783-2.618-1.558-3.606-2.903-.13-.178-.013-.274.098-.386.1-.101.223-.263.334-.393.111-.131.149-.224.223-.374.075-.15.037-.282-.019-.393-.056-.112-.5-.121-.686-1.65-.182-1.493-.367-1.288-.5-1.309-.129-.019-.278-.023-.427-.023-.15 0-.39.056-.594.279-.204.223-.779.761-.779 1.854 0 1.092.798 2.147.91 2.296.111.149 1.565 2.39 3.791 3.351.529.227 1.063.387 1.488.495.531.135 1.015.116 1.397.07.426-.051 1.32-.54 1.506-1.063.186-.522.186-.97.13-1.063-.056-.093-.205-.149-.428-.26z" />
        </svg>
        </button>
        </div>
        </div>
    );
}
