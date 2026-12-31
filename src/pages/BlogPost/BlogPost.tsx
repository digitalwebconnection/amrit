import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import NotFound from '../NotFound/NotFound';
import { blogsData } from '../../data/blogs';
import PostContent from './sections/PostContent';
import Sidebar from './sections/Sidebar';

interface BlogPostProps {
  onOpenContact?: () => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ onOpenContact }) => {
  const { postSlug } = useParams<{ postSlug: string }>();
  const post = blogsData.find((b) => b.slug === postSlug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [postSlug]);

  if (!post) return <NotFound />;

  const recentPosts = blogsData.filter((b) => b.slug !== post.slug).slice(0, 4);
  const isoDate = !Number.isNaN(Date.parse(post.date))
    ? new Date(post.date).toISOString().split('T')[0]
    : undefined;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://www.amritelectricals.com${post.image}`,
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Amrit Electricals',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.amritelectricals.com/logo.webp',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.amritelectricals.com/${post.slug}`,
    },
  };

  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title={`${post.title} | Amrit Electricals`}
        description={post.excerpt}
        ogImage={`https://www.amritelectricals.com${post.image}`}
        ogType="article"
        schema={blogSchema}
      />
      <PageBanner
        title={post.title}
        badge={post.category}
        bgImage={post.image}
        breadcrumbs={[
          { label: 'Blogs', href: '/news' },
          { label: post.category, href: `/category/${post.categorySlug}` },
          { label: post.title },
        ]}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <PostContent post={post} />
        </div>
        <div className="lg:col-span-4">
          <Sidebar recentPosts={recentPosts} onOpenContact={onOpenContact} />
        </div>
      </div>
    </main>
  );
};

export default BlogPost;
