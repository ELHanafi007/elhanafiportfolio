'use client';

import SectionTitle from '@/components/SectionTitle';
import { TESTIMONIALS } from '@/lib/testimonials-data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Star, Quote } from 'lucide-react';
import { useRef, useState, useEffect, useCallback } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Testimonials = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'top 70%',
                    scrub: 1,
                },
            });

            tl.from(containerRef.current, {
                y: 150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    const goToSlide = useCallback((index: number) => {
        setActiveIndex(index);
        if (scrollRef.current) {
            const cards = scrollRef.current.children;
            if (cards[index]) {
                const card = cards[index] as HTMLElement;
                scrollRef.current.scrollTo({
                    left: card.offsetLeft - scrollRef.current.offsetLeft,
                    behavior: 'smooth',
                });
            }
        }
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(() => {
            const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;
            goToSlide(nextIndex);
        }, 5000);
        return () => clearInterval(interval);
    }, [activeIndex, isPaused, goToSlide]);

    return (
        <section className="pb-section" id="testimonials">
            <div className="container" ref={containerRef}>
                <SectionTitle title="What Clients Say" />

                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
                    >
                        {TESTIMONIALS.map((testimonial, index) => (
                            <div
                                key={testimonial.name}
                                className="min-w-[320px] md:min-w-[450px] lg:min-w-[500px] snap-start flex-shrink-0 glass-card p-8 md:p-10 group hover:border-[#c9a96e]/30 transition-all duration-500 cursor-pointer"
                                onClick={() => goToSlide(index)}
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <Quote
                                        size={40}
                                        className="text-gold-gradient opacity-30"
                                        style={{
                                            color: '#c9a96e',
                                        }}
                                    />
                                    <div className="flex gap-1">
                                        {Array.from({
                                            length: testimonial.rating,
                                        }).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={16}
                                                className="fill-[#c9a96e] text-[#c9a96e]"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <p className="text-lg md:text-xl leading-relaxed text-foreground/90 italic mb-8">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>

                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#e8d5a8] flex items-center justify-center text-background font-anton text-lg">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-anton text-lg leading-none">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-muted-foreground text-sm mt-1">
                                            {testimonial.role},{' '}
                                            {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex justify-center gap-3 mt-8">
                        {TESTIMONIALS.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-2 rounded-full transition-all duration-500 ${
                                    index === activeIndex
                                        ? 'w-8 bg-gradient-to-r from-[#c9a96e] to-[#e8d5a8]'
                                        : 'w-2 bg-white/20 hover:bg-white/40'
                                }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
