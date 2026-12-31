import React from 'react';

interface FilterTabsProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  categories,
  activeCategory,
  onSelect,
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-2.5 mb-10">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            activeCategory === cat
              ? 'bg-primary-blue text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-orange hover:text-primary-orange'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
