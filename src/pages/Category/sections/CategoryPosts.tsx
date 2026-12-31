import React from 'react';
import BlogCard from '../../../components/BlogCard';
import type { BlogPost } from '../../../types';

interface CategoryPostsProps {
  posts: BlogPost[];
}

export const CategoryPosts: React.FC<CategoryPostsProps> = ({ posts }) => {
  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center max-w-lg mx-auto">
        <p className="text-base font-semibold text-slate-700">No posts yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
};

export default CategoryPosts;
