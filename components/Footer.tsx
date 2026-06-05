import { GENERAL_INFO } from '@/lib/data';
import { GitFork, Star } from 'lucide-react';
import Link from 'next/link';

interface RepoStats {
    stargazers_count: number;
    forks_count: number;
}

const FOOTER_LINKS = [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Lab', href: '/lab' },
    { name: 'Projects', href: '/#selected-projects' },
    { name: 'Contact', href: '/contact' },
];

const Footer = async () => {
    let stargazers_count = 0;
    let forks_count = 0;

    try {
        const repoStats = await fetch(
            'https://api.github.com/repos/ELHanafi007/portfolio',
            {
                next: {
                    revalidate: 60 * 60,
                },
            },
        );
        const data = (await repoStats.json()) as RepoStats;
        stargazers_count = data.stargazers_count || 0;
        forks_count = data.forks_count || 0;
    } catch {
        // Silently fail if GitHub API is unavailable
    }

    return (
        <footer className="text-center pb-5" id="contact">
            <div className="container">
                <p className="text-lg">Have a project in mind?</p>
                <a
                    href={`mailto:${GENERAL_INFO.email}`}
                    className="text-3xl sm:text-4xl font-anton inline-block mt-5 mb-10 hover:underline"
                >
                    {GENERAL_INFO.email}
                </a>

                {/* Page Links */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
                    {FOOTER_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="">
                    <a
                        href="https://github.com/ELHanafi007/portfolio"
                        target="_blank"
                        className="leading-none text-muted-foreground hover:underline hover:text-white"
                    >
                        Design & built by El Hanafi Abbaali
                        <div className="flex items-center justify-center gap-5 pt-1">
                            <span className="flex items-center gap-2">
                                <Star size={18} /> {stargazers_count}
                            </span>
                            <span className="flex items-center gap-2">
                                <GitFork size={18} /> {forks_count}
                            </span>
                        </div>
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
