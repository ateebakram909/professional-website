'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '@/lib/data';

const navLinks = [
    { label: 'About', href: '#about' }, { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' }, { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);
            const sections = navLinks.map(l => l.href.slice(1));
            for (const id of [...sections].reverse()) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 120) { setActiveSection(id); break; }
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (href: string) => {
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '0 1.5rem' }}>
                <div style={{
                    maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64,
                    background: scrolled ? 'rgba(2,2,2,0.88)' : 'transparent', backdropFilter: scrolled ? 'blur(24px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : 'none', borderRadius: scrolled ? '0 0 14px 14px' : 0, padding: scrolled ? '0 2rem' : '0', transition: 'all 0.3s ease'
                }}>
                    {/* Logo */}
                    <motion.a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '-0.03em', textDecoration: 'none', cursor: 'pointer' }} whileHover={{ scale: 1.05 }}>
                        <span className="gradient-text">{'<AA />'}</span>
                    </motion.a>

                    {/* Desktop Nav */}
                    <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }} className="hidden-mobile">
                        {navLinks.map(link => (
                            <motion.a key={link.href} href={link.href} onClick={e => { e.preventDefault(); handleNav(link.href); }}
                                style={{ padding: '0.375rem 0.875rem', fontSize: '0.875rem', fontWeight: 500, borderRadius: 8, textDecoration: 'none', color: activeSection === link.href.slice(1) ? '#C9A84C' : 'rgba(255,255,255,0.52)', background: activeSection === link.href.slice(1) ? 'rgba(201,168,76,0.08)' : 'transparent', transition: 'all 0.2s ease' }}
                                whileHover={{ color: '#C9A84C', scale: 1.02 }}>
                                {link.label}
                            </motion.a>
                        ))}
                        <motion.a href={`mailto:${personalInfo.email}`}
                            style={{ marginLeft: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.875rem', fontWeight: 700, borderRadius: 8, textDecoration: 'none', color: '#020202', background: 'linear-gradient(135deg, #C9A84C 0%, #F5D878 50%, #C9A84C 100%)', backgroundSize: '200% auto', boxShadow: '0 0 20px rgba(201,168,76,0.2)', transition: 'all 0.2s ease' }}
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.97 }}>
                            Hire Me
                        </motion.a>
                    </div>

                    {/* Mobile hamburger */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" aria-label="Toggle menu"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: 5, padding: 4 }}>
                        {[0, 1, 2].map(i => (
                            <motion.span key={i}
                                animate={{ rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0, y: menuOpen && i === 0 ? 10 : menuOpen && i === 2 ? -10 : 0, opacity: menuOpen && i === 1 ? 0 : 1 }}
                                style={{ display: 'block', width: 24, height: 2, background: '#C9A84C', borderRadius: 1, transformOrigin: 'center' }} />
                        ))}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}
                        style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 999, background: 'rgba(2,2,2,0.96)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(201,168,76,0.1)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {navLinks.map((link, i) => (
                            <motion.a key={link.href} href={link.href} onClick={e => { e.preventDefault(); handleNav(link.href); }}
                                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                                style={{ padding: '0.875rem 1rem', fontSize: '1rem', fontWeight: 500, borderRadius: 10, textDecoration: 'none', color: 'rgba(245,240,232,0.75)', borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
                                {link.label}
                            </motion.a>
                        ))}
                        <motion.a href={`mailto:${personalInfo.email}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
                            style={{ marginTop: '0.5rem', padding: '0.875rem 1rem', fontSize: '1rem', fontWeight: 700, borderRadius: 10, textDecoration: 'none', color: '#020202', background: 'linear-gradient(135deg, #C9A84C, #F5D878)', textAlign: 'center' }}>
                            Hire Me
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } .mobile-menu-btn { display: flex !important; } }
        @media (min-width: 769px) { .mobile-menu-btn { display: none !important; } }
      `}</style>
        </>
    );
}
