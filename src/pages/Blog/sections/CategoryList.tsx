import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryListProps {
  categories: Array<[string, string]>;
  activeSlug?: string;
}

export const CategoryList: React.FC<CategoryListProps> = ({ categories, activeSlug }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2.5 mb-10">
      <Link
        to="/news"
        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
          !activeSlug
            ? 'bg-primary-blue text-white'
            : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-orange'
        }`}
      >
        All Articles
      </Link>
      {categories.map(([catSlug, catName]) => (
        <Link
          key={catSlug}
          to={`/category/${catSlug}`}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
            activeSlug === catSlug
              ? 'bg-primary-blue text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-orange'
          }`}
        >
          {catName}
        </Link>
      ))}
    </div>
  );
};

export default CategoryList;
