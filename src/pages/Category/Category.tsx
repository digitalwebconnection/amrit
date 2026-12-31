import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import NotFound from '../NotFound/NotFound';
import { blogsData, blogCategories } from '../../data/blogs';
import CategoryList from '../Blog/sections/CategoryList';
import CategoryPosts from './sections/CategoryPosts';

export const Category: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const categories = Object.entries(blogCategories);
  const isKnownCategory = !slug || Boolean(blogCategories[slug]);
  if (!isKnownCategory) {
    return <NotFound />;
  }

  const filtered = slug ? blogsData.filter((b) => b.categorySlug === slug) : blogsData;
  const activeName = slug ? blogCategories[slug] : 'All Articles';

  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title={`${activeName} | Blogs - Amrit Electricals`}
        description={`Browse ${activeName} articles and technical solar guides from Amrit Electricals.`}
      />
      <PageBanner
        title={activeName}
        badge="Blog Category"
        breadcrumbs={[{ label: 'Blogs', href: '/news' }, { label: activeName }]}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <CategoryList categories={categories} activeSlug={slug} />
        <CategoryPosts posts={filtered} />
      </div>
    </main>
  );
};

export default Category;
