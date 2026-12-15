import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPostClient from './BlogPostClient';
import { DEVELOPER_BLOG_POSTS, getDeveloperBlogPost } from '../blog-data';

export function generateStaticParams() {
  return DEVELOPER_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getDeveloperBlogPost(slug);
  if (!post) return { title: 'Post Not Found | Caartzee Developers' };
  const url = `https://caartzee.com/developers/blog/${post.slug}`;
  return {
    metadataBase: new URL('https://caartzee.com'),
    title: `${post.title} | Caartzee Developers`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: 'Caartzee Developers',
      title: post.title,
      description: post.excerpt,
      images: [{ url: 'https://caartzee.com/developers/opengraph-image', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: ['https://caartzee.com/developers/opengraph-image'],
    },
  };
}

export default async function DeveloperBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getDeveloperBlogPost(slug);
  if (!post) notFound();
  return <BlogPostClient post={post} />;
}
