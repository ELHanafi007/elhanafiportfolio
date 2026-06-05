'use client';

import SectionTitle from '@/components/SectionTitle';
import TransitionLink from '@/components/TransitionLink';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/blog-data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CATEGORY_COLORS: Record<string, string> = {
    'Web Development': 'bg-primary/20 text-primary border-primary/30',
    Cybersecurity: 'bg-red-500/20 text-red-400 border-red-500/30',
    Personal: 'bg-secondary/20 text-secondary border-secondary/30',
};

const BlogPageContent = () => {
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const gridRef = useRef<HTMLDivElement>(null);

    const filteredPosts =
        activeCategory === 'All'
            ? BLOG_POSTS
            : BLOG_POSTS.filter((post) => post.category === activeCategory);

    useGSAP(
        () => {
            gsap.from('.blog-card', {
                y: 60,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 80%',
                },
            });
        },
        { scope: gridRef, dependencies: [activeCategory] },
    );

    return (
        <div>
            {/* Hero */}
            <section className="pt-32 pb-20">
                <div className="container">
                    <motion.p
                        className="text-muted-foreground uppercase tracking-[0.3em] mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        My thoughts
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
                        Blog
                    </motion.h1>
                    <motion.p
                        className="text-lg text-muted-foreground mt-6 max-w-[550px]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        Thoughts on web development, cybersecurity, and the
                        journey in between.
                    </motion.p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="pb-12">
                <div className="container">
                    <motion.div
                        className="flex flex-wrap gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        {BLOG_CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={cn(
                                    'px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border',
                                    activeCategory === category
                                        ? 'bg-primary text-primary-foreground border-primary'
                                        : 'glass-card border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-[#c9a96e]/30',
                                )}
                            >
                                {category}
                            </button>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="pb-section">
                <div className="container" ref={gridRef}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPosts.map((post) => (
                            <TransitionLink
                                href={`/blog/${post.slug}`}
                                key={post.slug}
                                className="blog-card group"
                            >
                                <article className="glass-card p-6 md:p-8 h-full flex flex-col group-hover:border-[#c9a96e]/30 transition-all duration-500 group-hover:-translate-y-1">
                                    {/* Category Badge */}
                                    <span
                                        className={cn(
                                            'inline-block self-start px-3 py-1 text-xs font-medium rounded-full border mb-5',
                                            CATEGORY_COLORS[post.category],
                                        )}
                                    >
                                        {post.category}
                                    </span>

                                    {/* Title */}
                                    <h3 className="text-xl md:text-2xl font-anton leading-tight mb-3 group-hover:text-gold-gradient transition-all duration-300">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="text-muted-foreground leading-relaxed mb-6 flex-grow line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    {/* Meta */}
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-white/[0.06]">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {new Date(
                                                post.date,
                                            ).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            {post.readTime}
                                        </span>
                                    </div>
                                </article>
                            </TransitionLink>
                        ))}
                    </div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-muted-foreground text-lg">
                                No articles in this category yet.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BlogPageContent;
