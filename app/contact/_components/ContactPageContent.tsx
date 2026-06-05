'use client';

import Button from '@/components/Button';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Github,
    Instagram,
    MessageCircle,
    Check,
    Copy,
} from 'lucide-react';
import { useState, FormEvent } from 'react';

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
    github: <Github size={22} />,
    whatsapp: <MessageCircle size={22} />,
    instagram: <Instagram size={22} />,
};

const ContactPageContent = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const handleReset = () => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setIsSubmitted(false);
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(GENERAL_INFO.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback
        }
    };

    const contactItems = [
        {
            icon: <Mail size={20} />,
            label: 'Email',
            value: GENERAL_INFO.email,
            href: `mailto:${GENERAL_INFO.email}`,
            action: copyEmail,
        },
        {
            icon: <Phone size={20} />,
            label: 'WhatsApp',
            value: '+212 631 305 954',
            href: 'https://wa.me/212631305954',
        },
        {
            icon: <MapPin size={20} />,
            label: 'Location',
            value: 'Morocco',
        },
    ];

    return (
        <div className="pt-32 pb-section">
            <div className="container">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 min-h-[calc(100vh-300px)] items-start">
                    {/* Left Panel */}
                    <div className="lg:col-span-5">
                        <motion.p
                            className="text-muted-foreground uppercase tracking-[0.3em] mb-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Contact
                        </motion.p>
                        <motion.h1
                            className="hero-title text-gold-gradient !leading-[1.1] !text-5xl md:!text-6xl lg:!text-7xl"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.3,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                        >
                            Let&apos;s
                            <br />
                            Connect
                        </motion.h1>
                        <motion.p
                            className="text-lg text-muted-foreground mt-6 mb-10 max-w-[400px]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            Have a project in mind? Let&apos;s bring it to life.
                        </motion.p>

                        {/* Contact Items */}
                        <div className="space-y-4 mb-10">
                            {contactItems.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.6 + index * 0.1,
                                    }}
                                >
                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={
                                                item.href.startsWith('mailto')
                                                    ? undefined
                                                    : '_blank'
                                            }
                                            rel="noreferrer"
                                            className="glass-card p-4 flex items-center gap-4 group hover:border-[#c9a96e]/30 transition-all duration-300 cursor-pointer"
                                            onClick={
                                                item.action
                                                    ? (e) => {
                                                          e.preventDefault();
                                                          item.action?.();
                                                      }
                                                    : undefined
                                            }
                                        >
                                            <div className="size-10 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#e8d5a8] flex items-center justify-center text-background flex-shrink-0">
                                                {item.icon}
                                            </div>
                                            <div className="flex-grow min-w-0">
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                                    {item.label}
                                                </p>
                                                <p className="text-foreground truncate">
                                                    {item.value}
                                                </p>
                                            </div>
                                            {item.action && (
                                                <div className="flex-shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                                                    {copied ? (
                                                        <Check
                                                            size={16}
                                                            className="text-primary"
                                                        />
                                                    ) : (
                                                        <Copy size={16} />
                                                    )}
                                                </div>
                                            )}
                                        </a>
                                    ) : (
                                        <div className="glass-card p-4 flex items-center gap-4">
                                            <div className="size-10 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#e8d5a8] flex items-center justify-center text-background flex-shrink-0">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                                                    {item.label}
                                                </p>
                                                <p className="text-foreground">
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <motion.div
                            className="mb-8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.9 }}
                        >
                            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
                                Follow me
                            </p>
                            <div className="flex gap-3">
                                {SOCIAL_LINKS.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="size-12 glass-card flex items-center justify-center hover:border-[#c9a96e]/30 hover:scale-110 transition-all duration-300 cursor-pointer"
                                    >
                                        {SOCIAL_ICONS[link.name]}
                                    </a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Availability */}
                        <motion.div
                            className="flex items-center gap-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 1.0 }}
                        >
                            <span className="relative flex size-3">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                                <span className="relative inline-flex size-3 rounded-full bg-primary" />
                            </span>
                            <span className="text-sm text-muted-foreground tracking-wide">
                                Available for full-time opportunities
                            </span>
                        </motion.div>
                    </div>

                    {/* Right Panel - Form */}
                    <motion.div
                        className="lg:col-span-7"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <div className="glass-card p-8 md:p-12 transition-all duration-500 focus-within:border-[#c9a96e]/20">
                            <AnimatePresence mode="wait">
                                {!isSubmitted ? (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                        initial={{ opacity: 1 }}
                                        exit={{
                                            opacity: 0,
                                            scale: 0.95,
                                            transition: { duration: 0.3 },
                                        }}
                                    >
                                        <div>
                                            <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                                                Name
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        name: e.target.value,
                                                    })
                                                }
                                                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-300"
                                                placeholder="Your name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        email: e.target.value,
                                                    })
                                                }
                                                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-300"
                                                placeholder="your@email.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                                                Subject
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.subject}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        subject: e.target.value,
                                                    })
                                                }
                                                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-300"
                                                placeholder="What's this about?"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                                                Message
                                            </label>
                                            <textarea
                                                required
                                                value={formData.message}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        message: e.target.value,
                                                    })
                                                }
                                                rows={5}
                                                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-300 resize-none min-h-[150px]"
                                                placeholder="Tell me about your project..."
                                            />
                                        </div>

                                        <Button
                                            as="button"
                                            type="submit"
                                            variant="primary"
                                            className="w-full mt-2"
                                        >
                                            Send Message
                                        </Button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success"
                                        className="flex flex-col items-center justify-center py-12 text-center"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            duration: 0.5,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                    >
                                        {/* Animated Checkmark */}
                                        <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{
                                                    duration: 0.4,
                                                    delay: 0.2,
                                                    type: 'spring',
                                                    stiffness: 200,
                                                }}
                                            >
                                                <Check
                                                    size={40}
                                                    className="text-primary"
                                                />
                                            </motion.div>
                                        </div>

                                        <h3 className="text-3xl font-anton mb-3">
                                            Message Sent!
                                        </h3>
                                        <p className="text-muted-foreground mb-8 max-w-[350px]">
                                            Thank you for reaching out.
                                            I&apos;ll get back to you soon.
                                        </p>

                                        <Button
                                            as="button"
                                            variant="dark"
                                            onClick={handleReset}
                                        >
                                            Send Another
                                        </Button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactPageContent;
