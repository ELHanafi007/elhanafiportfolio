export interface IBlogPost {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    date: string;
    category: 'Web Development' | 'Cybersecurity' | 'Personal';
    readTime: string;
}

export const BLOG_CATEGORIES = [
    'All',
    'Web Development',
    'Cybersecurity',
    'Personal',
] as const;

export const BLOG_POSTS: IBlogPost[] = [
    {
        title: 'Understanding Buffer Overflows: A Practical Introduction',
        slug: 'understanding-buffer-overflows',
        excerpt:
            'A deep dive into one of the most fundamental vulnerability classes in software security — how buffer overflows work, why they matter, and how attackers exploit them.',
        date: '2025-05-15',
        category: 'Cybersecurity',
        readTime: '8 min read',
        content: `Buffer overflows remain one of the most iconic and historically significant vulnerability classes in computer security. Despite decades of awareness and numerous mitigations, they continue to appear in modern software. Understanding how they work is essential for any developer who cares about writing secure code — and for anyone interested in the fascinating intersection of memory, code, and exploitation.

At its core, a buffer overflow occurs when a program writes data beyond the boundaries of allocated memory. In languages like C, where manual memory management is the norm, the compiler trusts the programmer to stay within bounds. When that trust is violated, the consequences range from crashes to complete system compromise. The stack, where local variables and function return addresses live, becomes the primary battleground.

Consider a simple C function that uses \`gets()\` to read user input into a fixed-size character array. If the input exceeds the buffer size, it overwrites adjacent memory on the stack — including the saved return address. An attacker who carefully crafts the input can redirect execution to arbitrary code. This is the classic stack-based buffer overflow, and it's the foundation upon which decades of exploitation research has been built.

The stack layout is crucial to understanding this attack. When a function is called, the CPU pushes the return address onto the stack, followed by the saved base pointer and local variables. The buffer sits among these locals. By overflowing the buffer with precisely calculated data, an attacker can overwrite the return address with a pointer to their shellcode — a small payload that typically spawns a command shell or establishes a reverse connection.

Modern systems employ several defenses: Address Space Layout Randomization (ASLR) randomizes memory addresses, making it harder to predict where code will be loaded. Stack canaries place sentinel values before the return address to detect overwrites. Non-executable stacks (NX/DEP) prevent code execution in data regions. Yet each of these mitigations has been circumvented through techniques like Return-Oriented Programming (ROP), information leaks, and format string vulnerabilities.

The lesson from buffer overflows isn't just technical — it's philosophical. They remind us that security is not a feature to be bolted on, but a fundamental property that must be designed in from the start. Languages like Rust enforce memory safety at compile time, eliminating entire classes of vulnerabilities. As developers, understanding these low-level mechanisms makes us better engineers, regardless of what language or framework we ultimately choose to work in.`,
    },
    {
        title: 'Building High-Performance Web Apps with Next.js 15',
        slug: 'nextjs-15-performance',
        excerpt:
            'Exploring the performance capabilities of Next.js 15 — from Server Components and streaming to caching strategies and Turbopack, here is how to build blazing-fast web experiences.',
        date: '2025-04-20',
        category: 'Web Development',
        readTime: '6 min read',
        content: `Next.js 15 represents a significant leap forward in the React ecosystem, bringing together server-first rendering, intelligent caching, and developer experience improvements that make building high-performance web applications more accessible than ever. Having used it extensively across multiple client projects, I want to share the patterns and strategies that have made the biggest impact on real-world performance.

Server Components are the foundation of Next.js 15's performance story. By default, components in the App Router are server components — they render on the server, send only HTML to the client, and carry zero JavaScript overhead. This is transformative for content-heavy pages. In my portfolio projects, moving data fetching and rendering logic to server components reduced client-side JavaScript bundles by 40-60%. The key insight is to push interactivity to the edges: only the components that truly need useState, useEffect, or event handlers should carry the 'use client' directive.

Streaming and Suspense boundaries allow you to progressively render pages, sending content to the browser as it becomes available rather than waiting for everything to complete. This dramatically improves perceived performance. For a restaurant website I built, the hero section and navigation render instantly while the menu items stream in. Users see content within milliseconds, even though the full page might take a second to complete. The loading.tsx convention makes this trivially easy to implement.

Caching in Next.js 15 operates at multiple levels: the Data Cache for fetch requests, the Full Route Cache for static pages, and the Router Cache for client-side navigation. Understanding these layers is essential. For mostly-static sites, the revalidate option on fetch gives you the best of both worlds — static performance with dynamic freshness. I typically set revalidation to 3600 seconds for content that changes daily and use on-demand revalidation via webhooks for immediate updates when clients edit their CMS content.

Image optimization through next/image is another massive win. The component automatically serves correctly-sized, modern-format images with lazy loading. Combined with the priority prop for above-the-fold images, this alone can improve Largest Contentful Paint by 50% or more. For my projects, I use the sizes prop to ensure the browser downloads the smallest sufficient image for the viewport, and I always specify width and height to prevent layout shift.

Turbopack, the new Rust-based bundler, has transformed the development experience. Hot Module Replacement is nearly instant, even in large codebases with hundreds of components. While still maturing, it's already fast enough to make the feedback loop between writing code and seeing results feel almost immediate. Combined with TypeScript's type checking and ESLint's static analysis, the development workflow feels incredibly productive.`,
    },
    {
        title: 'From Self-Taught to 1337: My Journey Into Tech',
        slug: 'self-taught-to-1337',
        excerpt:
            'The story of how I went from building my first HTML page to surviving the 1337 Piscine — a month of intense coding that changed how I think about problem-solving.',
        date: '2025-03-10',
        category: 'Personal',
        readTime: '5 min read',
        content: `Every developer has an origin story. Mine starts in 2022, in a small room in Morocco, with a laptop, an internet connection, and a burning curiosity about how websites work. I had no computer science background, no bootcamp enrollment, no mentor. Just YouTube tutorials, documentation, and an unreasonable amount of determination. Looking back, that naivety was both my biggest challenge and my greatest advantage.

The first few months were brutal. HTML and CSS felt manageable — you write tags, you see results. But JavaScript was a different beast entirely. Closures, asynchronous programming, the event loop — concepts that seemed designed to confuse beginners. I remember spending three days trying to understand why a for loop with setTimeout didn't behave as expected. When it finally clicked, I felt like I had unlocked a secret of the universe. That feeling, that dopamine hit of understanding, became my fuel.

By 2023, I had moved beyond tutorials into building real projects. React opened up a new world of component-based thinking. I discovered that programming wasn't just about syntax — it was about architecture, about breaking complex problems into manageable pieces. I started diving into computer science fundamentals: data structures, algorithms, how operating systems work. Each layer of understanding made the layers above it clearer. I began reading about systems programming, memory management, and for the first time, I glimpsed the machine beneath the abstraction.

Then came 1337, part of the 42 Network. The Piscine — a month-long immersive selection process — was unlike anything I had experienced. No teachers, no lectures, no hand-holding. Just you, your peers, and an endless stream of C programming challenges. You learn to read man pages like scripture. You discover that segfaults are not errors but teachers. You write your own printf, your own string library, your own memory allocator. The Piscine strips away everything except your ability to think, debug, and persevere.

What 1337 taught me went beyond technical skills. It taught me that the best way to learn is to struggle productively. It taught me that code reviews from peers are more valuable than any course. It taught me that the developer community is incredibly generous — people who were stuck on the same problem yesterday will help you today without hesitation. The Piscine didn't just make me a better programmer; it rewired how I approach problems in every area of life.

Today, I work as a freelance fullstack developer, building web applications for clients across different industries. I continue to explore cybersecurity, binary exploitation, and low-level systems programming in my spare time. The journey from that first HTML page to where I am now feels both impossibly long and impossibly short. And the most exciting part? I know I'm still at the beginning.`,
    },
];
