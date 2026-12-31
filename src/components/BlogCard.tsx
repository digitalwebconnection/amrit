import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import type { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col">
      <Link to={`/${post.slug}`} className="relative h-52 overflow-hidden bg-slate-100 block">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute bottom-0 left-4 bg-primary-blue group-hover:bg-primary-orange text-white text-xs font-semibold px-3 py-1 transition-colors">
          {post.category}
        </span>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/${post.slug}`}>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-blue transition-colors mb-2.5">
              {post.title}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} className="text-primary-blue" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <User size={13} className="text-primary-blue" /> {post.author}
            </span>
          </div>
          <Link
            to={`/${post.slug}`}
            className="inline-flex items-center gap-1 font-bold text-primary-orange hover:text-primary-blue"
          >
            Read <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
