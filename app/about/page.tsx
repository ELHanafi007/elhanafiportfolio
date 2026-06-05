import { Metadata } from 'next';
import AboutPageContent from './_components/AboutPageContent';

export const metadata: Metadata = {
    title: 'About - El Hanafi Abbaali',
    description:
        'Learn more about El Hanafi Abbaali — Fullstack Developer & Cybersecurity Enthusiast. My journey, philosophy, and the tools I use to build modern web experiences.',
};

export default function AboutPage() {
    return <AboutPageContent />;
}
