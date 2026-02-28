'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BackToTop() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.button initial={{ opacity: 0, scale: 0.5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(201,168,76,0.5)' }} whileTap={{ scale: 0.95 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #8B6914 0%, #C9A84C 50%, #F5D878 100%)', border: 'none', cursor: 'pointer', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: '#020202', boxShadow: '0 0 20px rgba(201,168,76,0.3)', fontWeight: 900 }}
                    aria-label="Back to top">
                    ↑
                </motion.button>
            )}
        </AnimatePresence>
    );
}
