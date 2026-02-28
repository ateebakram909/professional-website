'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';
import { personalInfo } from '@/lib/data';

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
    ssr: false,
    loading: () => (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 50, height: 50, border: '2px solid transparent', borderTopColor: '#C9A84C', borderRightColor: '#C9A84C', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
    ),
});

const taglines = personalInfo.taglines;

export default function Hero() {
    const [taglineIndex, setTaglineIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const y = useTransform(scrollY, [0, 400], [0, -60]);

    useEffect(() => {
        const target = taglines[taglineIndex];
        const speed = isDeleting ? 35 : 75;
        const timeout = setTimeout(() => {
            if (!isDeleting && displayText.length < target.length) setDisplayText(target.slice(0, displayText.length + 1));
            else if (isDeleting && displayText.length > 0) setDisplayText(target.slice(0, displayText.length - 1));
            else if (!isDeleting && displayText.length === target.length) setTimeout(() => setIsDeleting(true), 2200);
            else if (isDeleting && displayText.length === 0) { setIsDeleting(false); setTaglineIndex(prev => (prev + 1) % taglines.length); }
        }, speed);
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, taglineIndex]);

    const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section id="hero" ref={containerRef} style={{
            minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden',
            background: 'radial-gradient(ellipse at 65% 50%, rgba(201,168,76,0.04) 0%, transparent 55%), #020202',
        }}>
            {/* Subtle gold vignette */}
            <div style={{ position: 'absolute', top: '15%', right: '25%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />

            {/* 3D Canvas */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '55%', height: '100%', zIndex: 1 }} className="hero-canvas-desktop">
                <HeroScene />
            </div>

            {/* Content */}
            <motion.div style={{ opacity, y }} className="hero-content">
                <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', paddingTop: '5rem', paddingBottom: '5rem' }}>

                    {/* Availability badge */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 100, padding: '0.375rem 1rem', marginBottom: '2rem', fontSize: '0.78rem', color: '#C9A84C', fontWeight: 700, letterSpacing: '0.08em' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C9A84C', boxShadow: '0 0 10px #C9A84C', animation: 'pulseGlow 2.5s ease-in-out infinite' }} />
                        AVAILABLE FOR HIRE
                    </motion.div>

                    {/* Name */}
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
                        style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '0.5rem', maxWidth: 620 }}>
                        <span style={{ color: 'rgba(255,255,255,0.92)' }}>Muhammad</span><br />
                        <span className="gradient-text glitch" data-text="Ateeb Akram">Ateeb Akram</span>
                    </motion.h1>

                    {/* Role */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
                        style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1.25rem)', fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        Full-Stack Web Developer
                    </motion.div>

                    {/* Typewriter */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
                        style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)', color: '#C9A84C', fontWeight: 500, marginBottom: '2.5rem', minHeight: '2em', fontFamily: 'monospace' }}>
                        {'> '}{displayText}<span className="typewriter-cursor" style={{ color: 'rgba(201,168,76,0.6)' }}>█</span>
                    </motion.div>

                    {/* Stats */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
                        style={{ display: 'flex', gap: '2.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                        {[{ value: '3+', label: 'Years Exp.' }, { value: '20+', label: 'Projects' }, { value: '100%', label: 'Satisfaction' }].map(stat => (
                            <div key={stat.label}>
                                <div style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, background: 'linear-gradient(135deg, #C9A84C 0%, #F5D878 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>{stat.value}</div>
                                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', marginTop: 3 }}>{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* CTAs */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                        style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo('contact')}
                            style={{ padding: '0.875rem 2rem', background: 'linear-gradient(135deg, #C9A84C 0%, #F5D878 50%, #C9A84C 100%)', border: 'none', borderRadius: 10, color: '#020202', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', letterSpacing: '0.03em', boxShadow: '0 0 24px rgba(201,168,76,0.25)', fontFamily: 'inherit' }}>
                            Hire Me →
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.04, borderColor: 'rgba(201,168,76,0.5)', color: '#C9A84C' }} whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo('projects')}
                            style={{ padding: '0.875rem 2rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', letterSpacing: '0.02em', transition: 'all 0.2s ease', fontFamily: 'inherit' }}>
                            View Projects
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.04, borderColor: 'rgba(201,168,76,0.4)', color: '#C9A84C' }} whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo('contact')}
                            style={{ padding: '0.875rem 2rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', letterSpacing: '0.02em', transition: 'all 0.2s ease', fontFamily: 'inherit' }}>
                            Contact
                        </motion.button>
                    </motion.div>

                    {/* Scroll hint */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.2)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                        Scroll to explore
                        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }} style={{ fontSize: '0.9rem', color: '#C9A84C' }}>↓</motion.div>
                    </motion.div>
                </div>
            </motion.div>

            <style>{`
        @media (max-width: 768px) {
          .hero-canvas-desktop { width: 100% !important; opacity: 0.25 !important; }
          .hero-content { position: relative; z-index: 3; }
        }
      `}</style>
        </section>
    );
}
