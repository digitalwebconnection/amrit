import React from 'react';
import { Search } from 'lucide-react';

interface SortBarProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  sortBy: 'default' | 'name-asc' | 'name-desc' | 'category';
  onSortChange: (val: 'default' | 'name-asc' | 'name-desc' | 'category') => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  shownCount: number;
  totalCount: number;
}

export const SortBar: React.FC<SortBarProps> = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  categories,
  selectedCategory,
  onCategoryChange,
  shownCount,
  totalCount,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-8 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search 32 solar & electrical products..."
            aria-label="Search products"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500">
            Showing {shownCount} of {totalCount} products
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as typeof sortBy)}
            aria-label="Sort products"
            className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:border-primary-blue cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-primary-blue text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-primary-orange'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortBar;
