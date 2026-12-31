import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import { blogsData } from '../../data/blogs';
import BlogGrid from './sections/BlogGrid';

export const Blog: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);


  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title="Solar News & Technical Articles | Amrit Electricals"
        description="Read solar energy insights, Adani Solar updates, DISCOM net-metering guides, and BOS engineering articles from Amrit Electricals in Secunderabad."
      />
      <PageBanner
        title="News & Articles"
        badge="Latest Tips & Blog"
        subtitle="Solar energy insights, product guides, and DISCOM net-metering updates."
        breadcrumbs={[{ label: 'Blogs' }]}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        {/* <CategoryList categories={categories} /> */}
        <BlogGrid posts={blogsData} />
      </div>
    </main>
  );
};

export default Blog;
