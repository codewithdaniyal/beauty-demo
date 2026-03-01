'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface BeforeAfterSliderProps {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
    category?: string;
}

export default function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeLabel = 'BEFORE',
    afterLabel = 'AFTER',
    category
}: BeforeAfterSliderProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback((clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPosition(percent);
    }, []);

    const onPointerMove = useCallback(
        (e: MouseEvent | TouchEvent) => {
            if (!isDragging) return;
            const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
            handleMove(clientX);
        },
        [isDragging, handleMove]
    );

    const onPointerUp = useCallback(() => {
        setIsDragging(false);
    }, []);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', onPointerMove);
            window.addEventListener('mouseup', onPointerUp);
            window.addEventListener('touchmove', onPointerMove, { passive: false });
            window.addEventListener('touchend', onPointerUp);
        } else {
            window.removeEventListener('mousemove', onPointerMove);
            window.removeEventListener('mouseup', onPointerUp);
            window.removeEventListener('touchmove', onPointerMove);
            window.removeEventListener('touchend', onPointerUp);
        }

        return () => {
            window.removeEventListener('mousemove', onPointerMove);
            window.removeEventListener('mouseup', onPointerUp);
            window.removeEventListener('touchmove', onPointerMove);
            window.removeEventListener('touchend', onPointerUp);
        };
    }, [isDragging, onPointerMove, onPointerUp]);

    const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        handleMove(clientX);
    };

    return (
        <div className= "flex flex-col gap-4 w-full group" >
        <div
                ref={ containerRef }
    className = "relative overflow-hidden rounded-[2rem] cursor-ew-resize select-none touch-action-none aspect-[4/5] md:aspect-[16/9] bg-cream-200"
    onMouseDown = { handlePointerDown }
    onTouchStart = { handlePointerDown }
        >
        {/* AFTER image (background) */ }
        < div className = "absolute inset-0" >
            <img
                        src={ afterImage }
    alt = "After"
    className = "w-full h-full object-cover pointer-events-none"
        />
        </div>

    {/* BEFORE image (foreground, clipped) */ }
    <div
        className="absolute inset-0"
    style = {{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }
}
    >
    <img
            src={ beforeImage }
alt = "Before"
className = "w-full h-full object-cover pointer-events-none"
    />
    </div>

{/* Drag Handle */ }
<div
        className="absolute top-0 bottom-0 w-0.5 bg-white/80 pointer-events-none z-10"
style = {{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
    >
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white shadow-xl flex items-center justify-center text-mocha-500 ring-0 group-hover:scale-110 group-hover:ring-2 group-hover:ring-gold transition-all duration-300" >
        <ChevronLeft size={ 16 } strokeWidth = { 3} className = "-mr-1" />
            <ChevronRight size={ 16 } strokeWidth = { 3} />
                </div>
                </div>

{/* Labels */ }
<div className="absolute top-4 left-4 bg-mocha-500/80 text-white text-xs px-3 py-1 rounded-full pointer-events-none z-20 backdrop-blur-sm" >
    { beforeLabel }
    </div>
    < div className = "absolute top-4 right-4 bg-gold text-white text-xs px-3 py-1 rounded-full pointer-events-none z-20 shadow-sm shadow-gold/20" >
        { afterLabel }
        </div>
        </div>

{/* Optional Category text below image */ }
{
    category && (
        <div className="text-center mt-2" >
            <span className="text-sm font-medium text-mocha-400 bg-cream-200 px-4 py-1.5 rounded-full uppercase tracking-wider" >
                { category }
                </span>
                </div>
            )
}
</div>
    );
}
