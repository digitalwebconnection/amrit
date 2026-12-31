import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';

interface ArticleItem {
  image: string;
  date: string;
  author: string;
  category: string;
  title: string;
  excerpt: string;
}

const articles: ArticleItem[] = [
  {
    image: '/images/blogs/blog_1.webp',
    date: 'November 13, 2025',
    author: 'Amrit Electricals',
    category: 'Solar Energy',
    title: 'How Solar Power Can Cut Your Electricity Bills by Up to 80%',
    excerpt:
      'With electricity tariffs rising across India, explore how high-efficiency rooftop solar systems drastically reduce operational power costs.',
  },
  {
    image: '/images/blogs/blog_2.webp',
    date: 'November 6, 2025',
    author: 'Amrit Electricals',
    category: 'Adani Solar',
    title: "Adani Solar Driving India's Biggest Rooftop Energy Movement",
    excerpt:
      'Discover how Tier-1 TOPCon and Mono-PERC solar PV modules are transforming residential and industrial rooftops with 25-year warranties.',
  },
  {
    image: '/images/blogs/blog_3.webp',
    date: 'October 16, 2025',
    author: 'Amrit Electricals',
    category: 'Solar Technology',
    title: 'How Off-Grid, On-Grid & Hybrid Solar Systems Work',
    excerpt:
      'A complete guide for system integrators and homeowners on choosing between on-grid net metering, off-grid kits, and hybrid energy storage.',
  },
];

export const BlogPreview: React.FC = () => {
  return (
    <section
      id="blogs"
      className="py-16 lg:py-20 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Centered Header Matching Reference */}
        <div className="text-center max-w-2xl mx-auto mb-12 relative pt-4">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3 left-1/2 -translate-x-1/2 text-6xl sm:text-7xl font-extrabold tracking-tight text-transparent opacity-70 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            News
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                Latest Tips &amp; Blog
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              News &amp; <span className="text-primary-blue">Articles</span>
            </h2>
          </div>
        </div>

        {/* 3-Column Blog Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {articles.map((article, idx) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group bg-white border border-slate-200/90 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_40px_-8px_rgba(32,58,150,0.2)] hover:border-primary-orange/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Top Image with Bottom-Left Category Tag */}
              <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-0 left-5 bg-primary-blue group-hover:bg-primary-orange text-white text-xs font-semibold px-3.5 py-1.5 transition-colors duration-300 shadow-sm">
                  {article.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-primary-blue transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5 line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>

                {/* Date & Author Row */}
                <div className="flex flex-wrap items-center gap-4 pt-3.5 border-t border-slate-100 text-xs text-slate-500 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} className="text-primary-blue" />
                    <span>{article.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User size={14} className="text-primary-blue" />
                    <span>
                      By{' '}
                      <span className="text-primary-orange font-semibold">
                        {article.author}
                      </span>
                    </span>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
