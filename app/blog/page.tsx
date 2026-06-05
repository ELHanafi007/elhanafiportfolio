import { Metadata } from 'next';
import BlogPageContent from './_components/BlogPageContent';

export const metadata: Metadata = {
    title: 'Blog - El Hanafi Abbaali',
    description:
        'Articles about web development, cybersecurity, and my journey in tech by El Hanafi Abbaali.',
};

export default function BlogPage() {
    return <BlogPageContent />;
}
