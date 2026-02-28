'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const pos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });
    const animFrame = useRef<number>(0);

    useEffect(() => {
        if (window.innerWidth < 768) return;
        const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; if (!isVisible) setIsVisible(true); };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', () => setIsVisible(false));
        document.addEventListener('mouseenter', () => setIsVisible(true));

        const handleHoverStart = () => setIsHovering(true);
        const handleHoverEnd = () => setIsHovering(false);
        document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
            el.addEventListener('mouseenter', handleHoverStart);
            el.addEventListener('mouseleave', handleHoverEnd);
        });

        const animate = () => {
            const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
            ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.1);
            ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.1);
            if (dotRef.current) dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
            if (ringRef.current) ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
            animFrame.current = requestAnimationFrame(animate);
        };
        animFrame.current = requestAnimationFrame(animate);
        return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(animFrame.current); };
    }, [isVisible]);

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    <div ref={dotRef} style={{ position: 'fixed', top: 0, left: 0, width: 8, height: 8, background: isHovering ? '#F5D878' : '#C9A84C', borderRadius: '50%', zIndex: 10000, pointerEvents: 'none', boxShadow: `0 0 8px ${isHovering ? '#F5D878' : '#C9A84C'}`, transition: 'background 0.3s, box-shadow 0.3s', willChange: 'transform' }} />
                    <div ref={ringRef} style={{ position: 'fixed', top: 0, left: 0, width: isHovering ? 50 : 40, height: isHovering ? 50 : 40, border: `1px solid ${isHovering ? 'rgba(245,216,120,0.5)' : 'rgba(201,168,76,0.35)'}`, borderRadius: '50%', zIndex: 9999, pointerEvents: 'none', transition: 'border-color 0.3s, width 0.3s, height 0.3s', willChange: 'transform' }} />
                </>
            )}
        </AnimatePresence>
    );
}
