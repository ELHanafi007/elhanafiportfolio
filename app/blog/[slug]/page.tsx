import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/blog-data';
import { Metadata } from 'next';
import BlogPostContent from './_components/BlogPostContent';

export const generateStaticParams = async () => {
    return BLOG_POSTS.map((post) => ({ slug: post.slug }));
};

export const generateMetadata = async ({
    params,
}: {
    params: Promise<{ slug: string }>;
}) => {
    const { slug } = await params;
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    return {
        title: `${post?.title} - El Hanafi Abbaali`,
        description: post?.excerpt,
    } as Metadata;
};

const BlogPostPage = async ({
    params,
}: {
    params: Promise<{ slug: string }>;
}) => {
    const { slug } = await params;
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        return notFound();
    }

    const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug);

    return <BlogPostContent post={post} otherPosts={otherPosts} />;
};

export default BlogPostPage;
