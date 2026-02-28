'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '@/lib/data';

interface FormData { name: string; email: string; subject: string; message: string; }
interface FormErrors { name?: string; email?: string; subject?: string; message?: string; }

export default function Contact() {
    const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const validate = () => {
        const e: FormErrors = {};
        if (!form.name.trim() || form.name.length < 2) e.name = 'Name must be at least 2 characters';
        if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Please enter a valid email address';
        if (!form.subject.trim() || form.subject.length < 3) e.subject = 'Subject must be at least 3 characters';
        if (!form.message.trim() || form.message.length < 20) e.message = 'Message must be at least 20 characters';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setStatus('loading');
        await new Promise(r => setTimeout(r, 1500));
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
    };

    const Field = ({ label, name, type = 'text', multiline = false }: { label: string; name: keyof FormData; type?: string; multiline?: boolean }) => {
        const Comp = multiline ? 'textarea' : 'input';
        const hasError = !!errors[name];
        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.05em' }}>{label}</label>
                <Comp type={type} value={form[name]} rows={multiline ? 5 : undefined}
                    onChange={e => { setForm(p => ({ ...p, [name]: e.target.value })); if (errors[name]) setErrors(p => ({ ...p, [name]: undefined })); }}
                    style={{ background: hasError ? 'rgba(201,168,76,0.05)' : 'rgba(255,255,255,0.02)', border: `1px solid ${hasError ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 10, padding: '0.75rem 1rem', color: '#F5F0E8', fontSize: '0.88rem', fontFamily: 'inherit', outline: 'none', transition: 'all 0.2s ease', resize: multiline ? 'vertical' : undefined, width: '100%' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.5)'; e.target.style.boxShadow = '0 0 0 2px rgba(201,168,76,0.08)'; }}
                    onBlur={e => { e.target.style.borderColor = hasError ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.07)'; e.target.style.boxShadow = 'none'; }}
                    placeholder={name === 'name' ? 'Your full name' : name === 'email' ? 'your@email.com' : name === 'subject' ? "What's this about?" : 'Tell me about your project...'} />
                {hasError && <span style={{ fontSize: '0.72rem', color: '#D4B06A', marginTop: 2 }}>⚠ {errors[name]}</span>}
            </div>
        );
    };

    return (
        <section id="contact" style={{ padding: '6rem 1.5rem', background: 'linear-gradient(180deg, #020202 0%, #060606 100%)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '30%', left: '10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 300, height: 300, background: 'radial-gradient(circle, rgba(245,216,120,0.04) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(60px)' }} />

            <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div className="section-label">Get In Touch</div>
                    <h2 className="section-title">Let&apos;s Work <span className="gradient-text">Together</span></h2>
                    <p style={{ color: 'rgba(255,255,255,0.38)', marginTop: '1rem', maxWidth: 480, margin: '1rem auto 0', fontSize: '0.92rem' }}>Have a project in mind? Looking for a developer? I&apos;d love to hear from you.</p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'start' }}>
                    {/* Contact info */}
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F5F0E8', marginBottom: '0.5rem' }}>Let&apos;s build something great</h3>
                        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>Currently available for freelance work, full-time roles, and consulting.</p>

                        {[
                            { icon: '✉️', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: '#C9A84C' },
                            { icon: '💬', label: 'WhatsApp', value: personalInfo.whatsapp, href: personalInfo.whatsappLink, color: '#D4C090' },
                            { icon: '📍', label: 'Location', value: personalInfo.location, href: undefined, color: '#F5F0E8' },
                        ].map(item => (
                            <motion.div key={item.label} whileHover={{ x: 4 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.1)', borderRadius: 12, marginBottom: '0.75rem', transition: 'all 0.2s ease' }}>
                                <div style={{ width: 44, height: 44, borderRadius: 10, background: `rgba(201,168,76,0.08)`, border: `1px solid rgba(201,168,76,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</div>
                                <div>
                                    <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.27)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</div>
                                    {item.href ? (
                                        <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ color: item.color, fontSize: '0.88rem', fontWeight: 600, textDecoration: 'none' }}>{item.value}</a>
                                    ) : (
                                        <div style={{ color: item.color, fontSize: '0.88rem', fontWeight: 600 }}>{item.value}</div>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                            {[{ label: 'GitHub', href: personalInfo.github, icon: '🐙' }, { label: 'LinkedIn', href: personalInfo.linkedin, icon: '💼' }].map(s => (
                                <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05, borderColor: 'rgba(201,168,76,0.4)' }} whileTap={{ scale: 0.95 }}
                                    style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.85rem', textAlign: 'center', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                                    {s.icon} {s.label}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                                <Field label="Your Name *" name="name" />
                                <Field label="Email Address *" name="email" type="email" />
                            </div>
                            <Field label="Subject *" name="subject" />
                            <Field label="Message *" name="message" multiline />
                            <motion.button type="submit" disabled={status === 'loading' || status === 'success'}
                                whileHover={{ scale: status === 'loading' ? 1 : 1.02, boxShadow: '0 0 40px rgba(201,168,76,0.3)' }} whileTap={{ scale: 0.98 }}
                                style={{ padding: '1rem 2rem', background: status === 'success' ? 'linear-gradient(135deg, #8B6914, #C9A84C)' : 'linear-gradient(135deg, #C9A84C 0%, #F5D878 50%, #C9A84C 100%)', border: 'none', borderRadius: 10, color: '#020202', fontWeight: 800, fontSize: '1rem', cursor: status === 'loading' ? 'wait' : 'pointer', letterSpacing: '0.02em', boxShadow: '0 0 24px rgba(201,168,76,0.2)', transition: 'background 0.3s ease', fontFamily: 'inherit', backgroundSize: '200% auto', backgroundPosition: 'left center' }}>
                                {status === 'loading' ? '⏳ Sending...' : status === 'success' ? '✅ Message Sent!' : 'Send Message →'}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
            <style>{`@media (max-width: 480px) { .form-row { grid-template-columns: 1fr !important; } }`}</style>
        </section>
    );
}
