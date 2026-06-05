'use client';

import SectionTitle from '@/components/SectionTitle';
import Button from '@/components/Button';
import { MY_STACK, MY_EXPERIENCE } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const JOURNEY_DETAILS = [
    {
        year: '2025',
        period: '2025 — Present',
        description:
            'Building production web applications for international clients. Deep diving into binary exploitation, reverse engineering, and cybersecurity research.',
    },
    {
        year: '2024',
        period: '2024',
        description:
            'Completed the intensive 1337 Piscine — a month-long coding bootcamp by 42 Network. Mastered C programming, algorithms, and UNIX systems.',
    },
    {
        year: '2023',
        period: '2023',
        description:
            'Expanded into computer science fundamentals, data structures, algorithms, and systems programming. Started exploring low-level computing.',
    },
    {
        year: '2022',
        period: '2022',
        description:
            'Began the self-taught journey into web development. Learned HTML, CSS, JavaScript, and built first projects from scratch.',
    },
];

const STATS = [
    { value: '3+', label: 'Years Experience' },
    { value: '7+', label: 'Projects Completed' },
    { value: '10K+', label: 'Hours Coded' },
    { value: '20+', label: 'Technologies' },
];

const AboutPageContent = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const quoteRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const toolsRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: quoteRef.current,
                    start: 'top 75%',
                    end: 'bottom 60%',
                    scrub: 0.5,
                },
            });
            tl.from('.quote-line', {
                y: 80,
                opacity: 0,
                stagger: 0.1,
            });
        },
        { scope: quoteRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: timelineRef.current,
                    start: 'top 70%',
                    end: 'bottom 70%',
                    scrub: 0.5,
                },
            });
            tl.from('.timeline-item', {
                y: 60,
                opacity: 0,
                stagger: 0.3,
            });
            tl.from(
                '.timeline-line-inner',
                {
                    scaleY: 0,
                    transformOrigin: 'top',
                },
                0,
            );
        },
        { scope: timelineRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: toolsRef.current,
                    start: 'top 80%',
                    end: 'bottom 80%',
                    scrub: 0.5,
                },
            });
            tl.from('.tool-item', {
                opacity: 0,
                y: 40,
                stagger: 0.08,
            });
        },
        { scope: toolsRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: statsRef.current,
                    start: 'top 80%',
                    end: 'top 50%',
                    scrub: 0.5,
                },
            });
            tl.from('.stat-item', {
                y: 50,
                opacity: 0,
                stagger: 0.15,
            });
        },
        { scope: statsRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ctaRef.current,
                    start: 'top 80%',
                    end: 'top 50%',
                    scrub: 0.5,
                },
            });
            tl.from('.cta-content', {
                y: 60,
                opacity: 0,
                stagger: 0.1,
            });
        },
        { scope: ctaRef },
    );

    return (
        <div>
            {/* Hero */}
            <section className="pt-32 pb-section" ref={heroRef}>
                <div className="container">
                    <div className="grid md:grid-cols-12 gap-12 items-center">
                        <div className="md:col-span-7">
                            <motion.p
                                className="text-muted-foreground uppercase tracking-[0.3em] mb-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Get to know me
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
                                About Me
                            </motion.h1>
                            <motion.p
                                className="text-lg md:text-xl text-muted-foreground mt-8 max-w-[520px] leading-relaxed"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            >
                                Fullstack Developer & Cybersecurity Enthusiast
                                — crafting modern web systems with precision
                                UI/UX and security-first engineering.
                            </motion.p>
                        </div>
                        <motion.div
                            className="md:col-span-5 flex justify-center md:justify-end"
                            initial={{ opacity: 0, scale: 0.9, x: 40 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{
                                duration: 1,
                                delay: 0.4,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                        >
                            <div className="relative">
                                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#c9a96e] via-[#e8d5a8] to-[#c9a96e] opacity-50 blur-sm" />
                                <div className="relative w-[280px] h-[380px] md:w-[320px] md:h-[440px] rounded-3xl overflow-hidden border border-white/10">
                                    <Image
                                        src="/profile.jpg"
                                        alt="El Hanafi Abbaali"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Philosophy Quote */}
            <section className="pb-section" ref={quoteRef}>
                <div className="container">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-thin leading-tight">
                        <span className="quote-line block">
                            I believe in building digital
                        </span>
                        <span className="quote-line block">
                            experiences that merge{' '}
                            <span className="text-gold-gradient font-italiana">
                                aesthetics
                            </span>
                        </span>
                        <span className="quote-line block">
                            with engineering{' '}
                            <span className="text-gold-gradient font-italiana">
                                precision
                            </span>{' '}
                            —
                        </span>
                        <span className="quote-line block text-muted-foreground">
                            where every pixel serves a purpose
                        </span>
                        <span className="quote-line block text-muted-foreground">
                            and every line of code tells a story.
                        </span>
                    </h2>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="pb-section" ref={timelineRef}>
                <div className="container">
                    <SectionTitle title="My Journey" />

                    <div className="relative mt-16">
                        {/* Timeline line */}
                        <div className="absolute left-[19px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-border">
                            <div className="timeline-line-inner w-full h-full bg-gradient-to-b from-[#c9a96e] via-[#e8d5a8] to-[#c9a96e]" />
                        </div>

                        <div className="space-y-16 md:space-y-24">
                            {MY_EXPERIENCE.map((exp, index) => (
                                <div
                                    key={exp.title}
                                    className={`timeline-item relative flex flex-col md:flex-row gap-8 ${
                                        index % 2 === 0
                                            ? 'md:flex-row'
                                            : 'md:flex-row-reverse'
                                    }`}
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute left-[12px] md:left-1/2 md:-translate-x-1/2 top-1">
                                        <div className="size-4 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#e8d5a8] ring-4 ring-background" />
                                    </div>

                                    {/* Content */}
                                    <div
                                        className={`ml-12 md:ml-0 md:w-1/2 ${
                                            index % 2 === 0
                                                ? 'md:pr-16 md:text-right'
                                                : 'md:pl-16'
                                        }`}
                                    >
                                        <span className="inline-block px-3 py-1 text-sm font-anton tracking-wider text-gold-gradient border border-[#c9a96e]/30 rounded-full mb-3">
                                            {JOURNEY_DETAILS[index].year}
                                        </span>
                                        <h3 className="text-2xl md:text-3xl font-anton leading-tight mb-2">
                                            {exp.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm mb-3">
                                            {exp.company} · {exp.duration}
                                        </p>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {JOURNEY_DETAILS[index].description}
                                        </p>
                                    </div>

                                    {/* Spacer for alternating layout */}
                                    <div className="hidden md:block md:w-1/2" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Tools & Technologies */}
            <section className="pb-section" ref={toolsRef}>
                <div className="container">
                    <SectionTitle title="Tools & Technologies" />

                    <div className="space-y-16">
                        {Object.entries(MY_STACK).map(([category, tools]) => (
                            <div key={category}>
                                <p className="text-4xl font-anton leading-none text-muted-foreground uppercase mb-8">
                                    {category}
                                </p>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {tools.map((tool) => (
                                        <div
                                            key={tool.name}
                                            className="tool-item glass-card p-5 flex flex-col items-center gap-3 group hover:border-[#c9a96e]/30 transition-all duration-300 cursor-pointer"
                                        >
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-[#c9a96e]/0 group-hover:bg-[#c9a96e]/10 rounded-full blur-xl transition-all duration-500" />
                                                <Image
                                                    src={tool.icon}
                                                    alt={tool.name}
                                                    width={44}
                                                    height={44}
                                                    className="max-h-11 relative z-[1] group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </div>
                                            <span className="text-sm text-center leading-tight">
                                                {tool.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="pb-section" ref={statsRef}>
                <div className="container">
                    <div className="glass-card p-8 md:p-12">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                            {STATS.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="stat-item text-center"
                                >
                                    <p className="text-4xl md:text-5xl font-anton text-gold-gradient mb-2">
                                        {stat.value}
                                    </p>
                                    <p className="text-muted-foreground text-sm tracking-wide uppercase">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-section" ref={ctaRef}>
                <div className="container text-center">
                    <h2 className="cta-content hero-title text-gold-gradient !text-4xl md:!text-6xl !leading-tight mb-6">
                        Let&apos;s Build Something
                        <br />
                        Amazing Together
                    </h2>
                    <p className="cta-content text-lg text-muted-foreground max-w-[500px] mx-auto mb-10">
                        I&apos;m currently available for freelance projects and
                        full-time opportunities. Let&apos;s create something
                        extraordinary.
                    </p>
                    <div className="cta-content flex flex-wrap justify-center gap-4">
                        <Button as="link" href="/contact" variant="primary">
                            Get In Touch
                        </Button>
                        <Button
                            as="link"
                            href="/#selected-projects"
                            variant="dark"
                        >
                            View Projects
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPageContent;
