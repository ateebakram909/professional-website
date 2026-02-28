'use client';

import { motion } from 'framer-motion';
import { experience } from '@/lib/data';

const goldColors = ['#C9A84C', '#F5F0E8', '#D4C090', '#E8D070'];

export default function Experience() {
    return (
        <section id="experience" style={{ padding: '6rem 1.5rem', background: '#060606', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(201,168,76,0.03) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

            <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <div className="section-label">Journey</div>
                    <h2 className="section-title">Experience & <span className="gradient-text">Education</span></h2>
                </motion.div>

                <div style={{ position: 'relative' }}>
                    {/* Gradient line */}
                    <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1.2, ease: 'easeInOut' }}
                        style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg, #8B6914 0%, #C9A84C 40%, #F5D878 70%, #C9A84C 100%)', transform: 'translateX(-50%)', transformOrigin: 'top' }} />

                    {experience.map((item, i) => {
                        const isLeft = i % 2 === 0;
                        const accentColor = goldColors[i % goldColors.length];
                        return (
                            <motion.div key={item.id} initial={{ opacity: 0, x: isLeft ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: i * 0.1 }}
                                style={{ display: 'flex', justifyContent: isLeft ? 'flex-end' : 'flex-start', paddingLeft: isLeft ? 0 : 'calc(50% + 2rem)', paddingRight: isLeft ? 'calc(50% + 2rem)' : 0, marginBottom: '3rem', position: 'relative' }}
                                className="timeline-item">
                                {/* Dot */}
                                <div style={{ position: 'absolute', left: '50%', top: '1.5rem', transform: 'translateX(-50%)', width: 14, height: 14, borderRadius: '50%', background: accentColor, boxShadow: `0 0 16px ${accentColor}80`, zIndex: 2, border: '2px solid #060606' }} />

                                {/* Card */}
                                <motion.div whileHover={{ scale: 1.02, borderColor: 'rgba(201,168,76,0.3)' }}
                                    style={{ maxWidth: '90%', padding: '1.5rem', background: 'rgba(201,168,76,0.02)', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 16, transition: 'all 0.3s ease', position: 'relative' }}>
                                    <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: item.type === 'work' ? '#C9A84C' : '#F5F0E8', background: item.type === 'work' ? 'rgba(201,168,76,0.08)' : 'rgba(255,255,255,0.06)', border: `1px solid ${item.type === 'work' ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.12)'}`, borderRadius: 100, padding: '0.2rem 0.6rem', marginBottom: '0.75rem', display: 'inline-block' }}>
                                        {item.type === 'work' ? '💼 Work' : '🎓 Education'}
                                    </span>
                                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F5F0E8', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>{item.icon} {item.title}</div>
                                    <div style={{ fontSize: '0.85rem', color: accentColor, fontWeight: 600, marginBottom: '0.25rem' }}>{item.company}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em', marginBottom: '1rem', fontFamily: 'monospace' }}>{item.period} · {item.duration}</div>
                                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '1rem' }}>{item.description}</p>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                        {item.highlights.map(h => (
                                            <span key={h} style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 6, padding: '0.2rem 0.5rem' }}>{h}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style>{`@media (max-width: 640px) { .timeline-item { padding-left: 2rem !important; padding-right: 0 !important; justify-content: flex-start !important; } }`}</style>
        </section>
    );
}
