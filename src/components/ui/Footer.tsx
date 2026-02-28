'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';

export default function Footer() {
    const year = new Date().getFullYear();
    const links = [{ label: 'About', href: '#about' }, { label: 'Skills', href: '#skills' }, { label: 'Projects', href: '#projects' }, { label: 'Experience', href: '#experience' }, { label: 'Contact', href: '#contact' }];

    return (
        <footer style={{ background: '#010101', borderTop: '1px solid rgba(201,168,76,0.08)', padding: '3rem 1.5rem 2rem', position: 'relative', overflow: 'hidden' }}>
            {/* Top glow */}
            <div style={{ position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)', width: 600, height: 120, background: 'linear-gradient(180deg, rgba(201,168,76,0.07) 0%, transparent 100%)', pointerEvents: 'none', filter: 'blur(30px)' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                {/* Top row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(201,168,76,0.07)' }}>
                    {/* Brand */}
                    <div>
                        <motion.div whileHover={{ scale: 1.05 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            style={{ fontWeight: 900, fontSize: '1.5rem', letterSpacing: '-0.03em', marginBottom: '0.5rem', cursor: 'pointer' }}>
                            <span className="gradient-text">{'<AA />'}</span>
                        </motion.div>
                        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem', maxWidth: 240, lineHeight: 1.6 }}>Building exceptional digital experiences, one line of code at a time.</p>
                    </div>

                    {/* Nav */}
                    <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {links.map(link => (
                            <motion.a key={link.label} href={link.href} onClick={e => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }); }}
                                whileHover={{ color: '#C9A84C' }} style={{ padding: '0.375rem 0.75rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', borderRadius: 6, transition: 'color 0.2s' }}>
                                {link.label}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Social */}
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        {[{ label: 'GitHub', href: personalInfo.github, icon: '🐙' }, { label: 'LinkedIn', href: personalInfo.linkedin, icon: '💼' }, { label: 'Email', href: `mailto:${personalInfo.email}`, icon: '✉️' }, { label: 'WhatsApp', href: personalInfo.whatsappLink, icon: '💬' }].map(s => (
                            <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                                whileHover={{ scale: 1.15, y: -3, borderColor: 'rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.9 }}
                                style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                                {s.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Bottom row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.78rem' }}>© {year} Muhammad Ateeb Akram. All rights reserved.</p>
                    <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.78rem' }}>
                        Built with <span style={{ color: '#C9A84C' }}>Next.js</span> + <span style={{ color: '#D4C090' }}>Three.js</span> + <span style={{ color: '#F5F0E8' }}>Framer Motion</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
