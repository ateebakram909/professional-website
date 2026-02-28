'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';

// Map project gradients to gold-based styles
const cardStyles = [
    { top: '#C9A84C', glow: 'rgba(201,168,76,0.2)' },
    { top: '#F5F0E8', glow: 'rgba(255,255,255,0.12)' },
    { top: '#D4C090', glow: 'rgba(212,192,144,0.2)' },
    { top: '#C9A84C', glow: 'rgba(201,168,76,0.2)' },
    { top: '#F5D878', glow: 'rgba(245,216,120,0.2)' },
];

export default function Projects() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="projects" style={{ padding: '6rem 1.5rem', background: 'linear-gradient(180deg, #060606 0%, #020202 100%)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(201,168,76,0.03) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} style={{ marginBottom: '1rem' }}>
                    <div className="section-label">Portfolio</div>
                    <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
                </motion.div>

                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                    style={{ color: 'rgba(255,255,255,0.38)', marginBottom: '3rem', fontSize: '0.92rem', maxWidth: 560 }}>
                    Production-grade applications I&apos;ve built — each solving real problems for real users.
                </motion.p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
                    {projects.map((project, i) => {
                        const style = cardStyles[i % cardStyles.length];
                        return (
                            <motion.div key={project.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                                onMouseEnter={() => setHoveredId(project.id)} onMouseLeave={() => setHoveredId(null)}
                                whileHover={{ y: -8 }}
                                style={{
                                    background: '#0b0b0b', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 20, overflow: 'hidden', cursor: 'default', transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                    boxShadow: hoveredId === project.id ? `0 20px 60px -10px ${style.glow}, 0 0 0 1px rgba(201,168,76,0.12)` : '0 4px 20px rgba(0,0,0,0.4)'
                                }}>
                                {/* Gold top bar */}
                                <div style={{ height: 4, background: `linear-gradient(90deg, ${style.top}80 0%, ${style.top} 50%, ${style.top}80 100%)` }} />

                                <div style={{ padding: '1.75rem' }}>
                                    {/* Category & Featured */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                        <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)' }}>{project.category}</span>
                                        {project.featured && (
                                            <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C9A84C', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 100, padding: '0.2rem 0.6rem' }}>⭐ Featured</span>
                                        )}
                                    </div>

                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F5F0E8', marginBottom: '0.2rem', letterSpacing: '-0.02em' }}>{project.title}</h3>
                                    <div style={{ fontSize: '0.78rem', color: '#C9A84C', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '1rem' }}>{project.subtitle}</div>
                                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.48)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{project.description}</p>

                                    {/* Impact */}
                                    <div style={{ padding: '0.75rem', background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 10, fontSize: '0.78rem', color: '#C9A84C', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                                        💡 {project.impact}
                                    </div>

                                    {/* Tech stack */}
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                                        {project.techStack.map(tech => (
                                            <span key={tech} style={{ padding: '0.22rem 0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 6, fontSize: '0.7rem', color: 'rgba(255,255,255,0.42)', fontFamily: 'monospace' }}>{tech}</span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        <motion.a href={project.live} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                            style={{ flex: 1, padding: '0.6rem', background: 'linear-gradient(135deg, #C9A84C 0%, #F5D878 100%)', border: 'none', borderRadius: 8, color: '#020202', fontWeight: 800, fontSize: '0.78rem', textAlign: 'center', textDecoration: 'none', cursor: 'pointer', letterSpacing: '0.02em' }}>
                                            Live Demo →
                                        </motion.a>
                                        <motion.a href={project.github} whileHover={{ scale: 1.03, borderColor: 'rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.97 }}
                                            style={{ flex: 1, padding: '0.6rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.55)', fontWeight: 600, fontSize: '0.78rem', textAlign: 'center', textDecoration: 'none', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                                            GitHub ↗
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
