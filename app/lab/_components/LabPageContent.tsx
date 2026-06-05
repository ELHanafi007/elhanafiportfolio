'use client';

import SectionTitle from '@/components/SectionTitle';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { motion } from 'framer-motion';
import { Shield, Code, Terminal } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXPERIMENTS = [
    {
        title: 'Buffer Overflow Visualizer',
        description:
            'Interactive visualization of stack-based buffer overflow exploitation. See how memory gets corrupted in real-time.',
        status: 'Concept' as const,
        tags: ['C', 'Assembly', 'Security'],
    },
    {
        title: 'CSS Art Gallery',
        description:
            'Pure CSS illustrations and animations. No images, no JavaScript — just the beauty of cascading style sheets.',
        status: 'WIP' as const,
        tags: ['CSS', 'Art', 'Animation'],
    },
    {
        title: 'Sorting Algorithm Theater',
        description:
            'Watch sorting algorithms battle it out in real-time. Visualize bubble sort, quicksort, merge sort, and more.',
        status: 'Live' as const,
        tags: ['Algorithms', 'TypeScript', 'Canvas'],
    },
    {
        title: 'Network Packet Analyzer',
        description:
            'A web-based tool for visualizing network packet structures. Understand TCP/IP, HTTP headers, and protocol layers.',
        status: 'Concept' as const,
        tags: ['Networking', 'Security', 'WebSockets'],
    },
    {
        title: 'Terminal Portfolio',
        description:
            'An alternative portfolio experience built as an interactive terminal. Type commands to navigate through projects and skills.',
        status: 'Live' as const,
        tags: ['React', 'TypeScript', 'CLI'],
    },
    {
        title: 'Binary Clock',
        description:
            'A real-time binary clock displaying current time in pure binary representation with smooth bit transitions.',
        status: 'Live' as const,
        tags: ['Binary', 'JavaScript', 'Canvas'],
    },
];

const STATUS_STYLES = {
    Live: 'bg-primary/20 text-primary border-primary/30',
    WIP: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    Concept: 'bg-secondary/20 text-secondary border-secondary/30',
};

const RESEARCH = [
    {
        title: 'Binary Exploitation',
        description:
            'Studying memory corruption vulnerabilities, stack/heap exploitation techniques, and developing custom exploits for CTF challenges.',
        icon: Shield,
    },
    {
        title: 'Reverse Engineering',
        description:
            'Analyzing compiled binaries, understanding assembly code, and using tools like GDB and objdump to uncover program behavior.',
        icon: Code,
    },
    {
        title: 'Systems Programming',
        description:
            'Building low-level tools and utilities in C, understanding OS internals, memory management, and process control.',
        icon: Terminal,
    },
];

const LabPageContent = () => {
    const experimentsRef = useRef<HTMLDivElement>(null);
    const researchRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.from('.experiment-card', {
                y: 60,
                opacity: 0,
                stagger: 0.12,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: experimentsRef.current,
                    start: 'top 80%',
                },
            });
        },
        { scope: experimentsRef },
    );

    useGSAP(
        () => {
            gsap.from('.research-card', {
                y: 50,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: researchRef.current,
                    start: 'top 80%',
                },
            });
        },
        { scope: researchRef },
    );

    return (
        <div>
            {/* Hero */}
            <section className="pt-32 pb-section">
                <div className="container">
                    <motion.p
                        className="text-muted-foreground uppercase tracking-[0.3em] mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Experiments
                    </motion.p>
                    <motion.h1
                        className="hero-title text-gold-gradient !leading-[1.1]"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        The Lab
                    </motion.h1>
                    <motion.p
                        className="text-lg text-muted-foreground mt-6 max-w-[550px]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        Where ideas get compiled, tested, and sometimes
                        segfault.
                        <span className="inline-block ml-1 w-[2px] h-5 bg-primary animate-pulse align-middle" />
                    </motion.p>

                    {/* Decorative Circuit Line */}
                    <motion.div
                        className="mt-16 flex items-center gap-2"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 0.4, scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.7 }}
                        style={{ transformOrigin: 'left' }}
                    >
                        <div className="size-2 rounded-full bg-[#c9a96e]" />
                        <div className="h-px flex-grow bg-gradient-to-r from-[#c9a96e] to-transparent" />
                        <div className="size-1.5 rounded-full bg-[#c9a96e]/50" />
                        <div className="h-px w-24 bg-[#c9a96e]/30" />
                        <div className="size-2 rounded-full bg-[#c9a96e]/30" />
                    </motion.div>
                </div>
            </section>

            {/* Experiments Grid */}
            <section className="pb-section" ref={experimentsRef}>
                <div className="container">
                    <SectionTitle title="Experiments & Research" />

                    <div className="grid md:grid-cols-2 gap-6">
                        {EXPERIMENTS.map((experiment) => (
                            <div
                                key={experiment.title}
                                className="experiment-card glass-card p-6 md:p-8 group hover:border-[#c9a96e]/30 transition-all duration-500 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                            >
                                {/* Circuit decoration */}
                                <div className="absolute top-3 right-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <svg
                                        width="60"
                                        height="60"
                                        viewBox="0 0 60 60"
                                        className="text-[#c9a96e]"
                                    >
                                        <line
                                            x1="0"
                                            y1="20"
                                            x2="40"
                                            y2="20"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                        />
                                        <line
                                            x1="40"
                                            y1="20"
                                            x2="40"
                                            y2="50"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                        />
                                        <circle
                                            cx="40"
                                            cy="20"
                                            r="3"
                                            fill="currentColor"
                                        />
                                        <circle
                                            cx="20"
                                            cy="20"
                                            r="2"
                                            fill="currentColor"
                                        />
                                        <line
                                            x1="20"
                                            y1="0"
                                            x2="20"
                                            y2="20"
                                            stroke="currentColor"
                                            strokeWidth="1"
                                        />
                                    </svg>
                                </div>

                                {/* Status Badge */}
                                <span
                                    className={cn(
                                        'inline-block px-3 py-1 text-xs font-medium rounded-full border mb-5',
                                        STATUS_STYLES[experiment.status],
                                    )}
                                >
                                    {experiment.status}
                                </span>

                                {/* Title */}
                                <h3 className="text-xl md:text-2xl font-anton leading-tight mb-3">
                                    {experiment.title}
                                </h3>

                                {/* Description */}
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    {experiment.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {experiment.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] text-muted-foreground border border-white/[0.06]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Circuit Divider */}
            <div className="container">
                <div className="flex items-center gap-2 opacity-30 mb-0">
                    <div className="size-2 rounded-full bg-[#c9a96e]/50" />
                    <div className="h-px w-16 bg-[#c9a96e]/40" />
                    <div className="size-3 rounded-full border border-[#c9a96e]/40" />
                    <div className="h-px flex-grow bg-gradient-to-r from-[#c9a96e]/40 via-[#c9a96e]/20 to-transparent" />
                    <div className="size-1.5 rounded-full bg-[#c9a96e]/30" />
                </div>
            </div>

            {/* Research Interests */}
            <section className="py-section" ref={researchRef}>
                <div className="container">
                    <SectionTitle title="Research Interests" />

                    <div className="grid md:grid-cols-3 gap-6">
                        {RESEARCH.map((item) => (
                            <div
                                key={item.title}
                                className="research-card glass-card p-8 group hover:border-[#c9a96e]/30 transition-all duration-500 relative overflow-hidden"
                            >
                                {/* Gold bottom accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="size-12 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#e8d5a8] flex items-center justify-center text-background mb-5">
                                    <item.icon size={22} />
                                </div>

                                <h3 className="text-xl font-anton leading-tight mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-muted-foreground leading-relaxed text-sm">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LabPageContent;
