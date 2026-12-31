import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="w-11 h-11 lg:w-10 lg:h-10 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40 hover:border-primary-orange flex items-center justify-center cursor-pointer"
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`w-11 h-11 lg:w-10 lg:h-10 rounded-lg font-bold text-sm transition-colors cursor-pointer ${
            page === currentPage
              ? 'bg-primary-blue text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-primary-orange'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="w-11 h-11 lg:w-10 lg:h-10 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40 hover:border-primary-orange flex items-center justify-center cursor-pointer"
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;
