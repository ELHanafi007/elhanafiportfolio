'use client';

import TransitionLink from '@/components/TransitionLink';
import { IBlogPost } from '@/lib/blog-data';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

const CATEGORY_COLORS: Record<string, string> = {
    'Web Development': 'bg-primary/20 text-primary border-primary/30',
    Cybersecurity: 'bg-red-500/20 text-red-400 border-red-500/30',
    Personal: 'bg-secondary/20 text-secondary border-secondary/30',
};

interface Props {
    post: IBlogPost;
    otherPosts: IBlogPost[];
}

const BlogPostContent = ({ post, otherPosts }: Props) => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const paragraphs = post.content.split('\n\n');

    return (
        <div>
            {/* Reading Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-[3px] z-[10]">
                <div
                    className="h-full transition-[width] duration-150"
                    style={{
                        width: `${scrollProgress}%`,
                        background:
                            'linear-gradient(90deg, #c9a96e, #e8d5a8, #c9a96e)',
                    }}
                />
            </div>

            {/* Article Header */}
            <section className="pt-32 pb-16">
                <div className="container max-w-[800px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <TransitionLink
                            href="/blog"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10 group"
                        >
                            <ArrowLeft
                                size={18}
                                className="group-hover:-translate-x-1 transition-transform"
                            />
                            Back to Blog
                        </TransitionLink>
                    </motion.div>

                    <motion.span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded-full border mb-6 ${CATEGORY_COLORS[post.category]}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        {post.category}
                    </motion.span>

                    <motion.h1
                        className="font-italiana text-4xl md:text-5xl lg:text-6xl uppercase leading-[1.1] tracking-wide mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        {post.title}
                    </motion.h1>

                    <motion.div
                        className="flex items-center gap-5 text-sm text-muted-foreground mb-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            {new Date(post.date).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                            })}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} />
                            {post.readTime}
                        </span>
                    </motion.div>

                    {/* Gold divider */}
                    <motion.div
                        className="hero-title-line"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    />
                </div>
            </section>

            {/* Article Body */}
            <section className="pb-section">
                <div className="container max-w-[800px]">
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className={`leading-relaxed text-muted-foreground ${
                                    index === 0
                                        ? 'text-xl text-foreground/90'
                                        : 'text-lg'
                                }`}
                            >
                                {paragraph}
                            </p>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* More Articles */}
            {otherPosts.length > 0 && (
                <section className="pb-section">
                    <div className="container max-w-[800px]">
                        {/* Gold divider */}
                        <div className="hero-title-line mb-16" />

                        <h3 className="text-xl uppercase tracking-wider mb-10">
                            More Articles
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            {otherPosts.map((otherPost) => (
                                <TransitionLink
                                    href={`/blog/${otherPost.slug}`}
                                    key={otherPost.slug}
                                    className="group"
                                >
                                    <article className="glass-card p-6 h-full group-hover:border-[#c9a96e]/30 transition-all duration-500 group-hover:-translate-y-1">
                                        <span
                                            className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full border mb-4 ${CATEGORY_COLORS[otherPost.category]}`}
                                        >
                                            {otherPost.category}
                                        </span>
                                        <h4 className="text-lg font-anton leading-tight mb-2">
                                            {otherPost.title}
                                        </h4>
                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                            {otherPost.excerpt}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-3">
                                            {new Date(
                                                otherPost.date,
                                            ).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </article>
                                </TransitionLink>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default BlogPostContent;
