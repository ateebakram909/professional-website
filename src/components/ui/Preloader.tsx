'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) { clearInterval(interval); setTimeout(() => setLoading(false), 400); return 100; }
                return Math.min(prev + Math.random() * 15 + 5, 100);
            });
        }, 110);
        return () => clearInterval(interval);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div key="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5, ease: 'easeInOut' }}
                    style={{ position: 'fixed', inset: 0, background: '#020202', zIndex: 99999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
                    {/* Brand */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ textAlign: 'center' }}>
                        <div style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'rgba(201,168,76,0.5)', letterSpacing: '0.35em', marginBottom: '0.5rem' }}>INITIALIZING</div>
                        <div style={{ fontSize: '1.6rem', fontWeight: 900, background: 'linear-gradient(135deg, #8B6914 0%, #C9A84C 40%, #F5D878 60%, #C9A84C 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '-0.03em' }}>
                            ATEEB AKRAM
                        </div>
                    </motion.div>

                    {/* Rings */}
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} style={{ position: 'relative', width: 80, height: 80 }}>
                        <div style={{ position: 'absolute', inset: 0, border: '2px solid rgba(255,255,255,0.04)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', inset: 0, border: '2px solid transparent', borderTopColor: '#C9A84C', borderRightColor: '#F5D878', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                        <div style={{ position: 'absolute', inset: 8, border: '2px solid transparent', borderBottomColor: '#8B6914', borderRadius: '50%', animation: 'spin 0.7s linear infinite reverse' }} />
                        <div style={{ position: 'absolute', inset: '50%', width: 8, height: 8, transform: 'translate(-50%,-50%)', background: '#C9A84C', borderRadius: '50%', boxShadow: '0 0 12px #C9A84C' }} />
                    </motion.div>

                    {/* Progress */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ width: 200, textAlign: 'center' }}>
                        <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: '0.5rem' }}>
                            <div style={{ height: '100%', background: 'linear-gradient(90deg, #8B6914, #C9A84C, #F5D878)', borderRadius: 2, width: `${Math.min(progress, 100)}%`, boxShadow: '0 0 8px rgba(201,168,76,0.6)', transition: 'width 0.1s ease' }} />
                        </div>
                        <div style={{ fontFamily: 'monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}>{Math.min(Math.round(progress), 100)}%</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
