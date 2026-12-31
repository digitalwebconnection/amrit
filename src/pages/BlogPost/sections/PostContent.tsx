import React from 'react';
import { Calendar, User, Clock } from 'lucide-react';
import type { BlogPost } from '../../../types';

interface PostContentProps {
  post: BlogPost;
}

export const PostContent: React.FC<PostContentProps> = ({ post }) => {
  return (
    <article className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <img src={post.image} alt={post.title} className="w-full h-64 sm:h-80 object-cover" />
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-4 mb-6 border-b border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="text-primary-blue" /> {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User size={14} className="text-primary-blue" /> By{' '}
            <strong className="text-primary-orange">{post.author}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-primary-blue" /> {post.readTime}
          </span>
        </div>

        <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
};

export default PostContent;
