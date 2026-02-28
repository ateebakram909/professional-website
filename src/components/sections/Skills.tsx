'use client';

import { motion } from 'framer-motion';
import { skills } from '@/lib/data';

const categories = ['Frontend', 'Backend', 'DevOps'];
const catConfig: Record<string, { color: string; bg: string; border: string; icon: string }> = {
    Frontend: { color: '#C9A84C', bg: 'rgba(201,168,76,0.04)', border: 'rgba(201,168,76,0.15)', icon: '⚛️' },
    Backend: { color: '#F5F0E8', bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.1)', icon: '🔧' },
    DevOps: { color: '#D4C090', bg: 'rgba(212,192,144,0.04)', border: 'rgba(212,192,144,0.15)', icon: '⚙️' },
};

export default function Skills() {
    return (
        <section id="skills" style={{ padding: '6rem 1.5rem', background: '#060606', position: 'relative', overflow: 'hidden' }}>
            {/* Grid lines */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <div className="section-label">Technical Arsenal</div>
                    <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
                    <p style={{ color: 'rgba(255,255,255,0.35)', marginTop: '1rem', maxWidth: 480, margin: '1rem auto 0', fontSize: '0.92rem' }}>A curated set of tools and technologies I use to build world-class products</p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {categories.map((cat, catIdx) => {
                        const cfg = catConfig[cat];
                        const catSkills = skills.filter(s => s.category === cat);
                        return (
                            <motion.div key={cat} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: catIdx * 0.1 }}
                                style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, borderRadius: 20, padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: -40, right: -40, width: 150, height: 150, background: `radial-gradient(circle, ${cfg.color}15 0%, transparent 70%)`, borderRadius: '50%' }} />
                                <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: cfg.color, marginBottom: '1.5rem', position: 'relative' }}>
                                    {cfg.icon} {cat}
                                </div>
                                {catSkills.map((skill, i) => (
                                    <motion.div key={skill.name} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: catIdx * 0.1 + i * 0.06 }} whileHover={{ x: 4 }} style={{ marginBottom: '1.1rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>
                                                <span>{skill.icon}</span><span>{skill.name}</span>
                                            </div>
                                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.color, fontFamily: 'monospace' }}>{skill.level}%</span>
                                        </div>
                                        <div style={{ height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
                                            <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ delay: catIdx * 0.1 + i * 0.06 + 0.3, duration: 0.9, ease: 'easeOut' }}
                                                style={{ height: '100%', background: `linear-gradient(90deg, ${cfg.color}aa, ${cfg.color})`, borderRadius: 2, boxShadow: `0 0 8px ${cfg.color}60` }} />
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Additional tech */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
                    style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 16, display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.2em', textTransform: 'uppercase', width: '100%', textAlign: 'center', marginBottom: '0.25rem' }}>Also proficient in</div>
                    {['Clerk Auth', 'Zustand', 'React Query', 'tRPC', 'Zod', 'Drizzle ORM', 'Shadcn UI', 'Radix UI', 'Notion API', 'Resend'].map(t => (
                        <span key={t} style={{ padding: '0.35rem 0.85rem', background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.12)', borderRadius: 100, fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>{t}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
