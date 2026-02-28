'use client';

import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';

const stats = [
    { value: '3+', label: 'Years Experience', icon: '⚡' },
    { value: '20+', label: 'Projects Delivered', icon: '🚀' },
    { value: '100%', label: 'Client Satisfaction', icon: '⭐' },
    { value: '6th', label: 'Semester BSCS', icon: '🎓' },
];

export default function About() {
    return (
        <section id="about" style={{ padding: '6rem 1.5rem', background: 'linear-gradient(180deg, #020202 0%, #060606 100%)', position: 'relative', overflow: 'hidden' }}>
            {/* Background decoration */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }} style={{ marginBottom: '4rem' }}>
                    <div className="section-label">About Me</div>
                    <h2 className="section-title">The Developer <span className="gradient-text">Behind The Code</span></h2>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'start' }}>
                    {/* Bio column */}
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}>
                        {/* Avatar — real photo */}
                        <div style={{ position: 'relative', width: 160, height: 160, marginBottom: '2rem', flexShrink: 0 }}>
                            {/* Rotating gold ring */}
                            <div style={{ position: 'absolute', inset: -5, borderRadius: '50%', background: 'conic-gradient(from 0deg, #8B6914 0%, #C9A84C 30%, #F5D878 50%, #C9A84C 70%, #8B6914 100%)', animation: 'spin 5s linear infinite', zIndex: 0 }} />
                            {/* Dark gap */}
                            <div style={{ position: 'absolute', inset: -1, borderRadius: '50%', background: '#020202', zIndex: 1 }} />
                            {/* Photo circle */}
                            <div style={{ position: 'relative', width: 160, height: 160, borderRadius: '50%', overflow: 'hidden', zIndex: 2, boxShadow: '0 0 40px rgba(201,168,76,0.2), 0 0 80px rgba(201,168,76,0.07)' }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/avatar.jpg" alt="Muhammad Ateeb Akram" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
                            </div>
                            {/* Online dot */}
                            <div style={{ position: 'absolute', bottom: 10, right: 10, width: 16, height: 16, borderRadius: '50%', background: '#22c55e', border: '3px solid #020202', zIndex: 3, boxShadow: '0 0 10px rgba(34,197,94,0.7)' }} />
                        </div>


                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F5F0E8', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{personalInfo.name}</h3>
                        <div style={{ fontSize: '0.8rem', color: '#C9A84C', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Full-Stack Web Developer</div>

                        {[personalInfo.bio.split('\n\n')[0], personalInfo.bio.split('\n\n')[1]].map((para, i) => (
                            <p key={i} style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontSize: '0.92rem', marginBottom: '1rem' }}>{para}</p>
                        ))}

                        {/* Info pills */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem' }}>
                            {[`📍 ${personalInfo.location}`, `🎓 ${personalInfo.education}`, `📧 ${personalInfo.email}`].map(item => (
                                <span key={item} style={{ padding: '0.375rem 0.875rem', background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 100, fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.02em' }}>{item}</span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats column */}
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.15 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                            {stats.map((stat, i) => (
                                <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 * i, duration: 0.5 }}
                                    whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,76,0.35)' }}
                                    style={{ padding: '1.5rem', background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 16, transition: 'all 0.3s ease' }}>
                                    <div style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{stat.icon}</div>
                                    <div style={{ fontSize: '1.75rem', fontWeight: 900, background: 'linear-gradient(135deg, #C9A84C 0%, #F5D878 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.1 }}>{stat.value}</div>
                                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* What I Bring */}
                        <div style={{ padding: '1.5rem', background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 16 }}>
                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C9A84C', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>What I Bring</div>
                            {['🔧 End-to-end full-stack architecture', '⚡ Performance-first development mindset', '🎨 Pixel-perfect, accessible UI', '♻️ Clean, maintainable, scalable code', '🤝 Clear communication & fast delivery'].map(item => (
                                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0', color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{item}</div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
