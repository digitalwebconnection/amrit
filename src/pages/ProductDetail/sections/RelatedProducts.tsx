import React from 'react';
import { Link } from 'react-router-dom';
import type { ProductRecord } from '../../../types';

interface RelatedProductsProps {
  items: ProductRecord[];
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({ items }) => {
  return (
    <div className="mt-10 pt-8 border-t border-slate-200">
      <h3 className="text-xl font-bold text-slate-900 mb-5">Related Products</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((rel) => (
          <Link
            key={rel.slug}
            to={`/product/${rel.slug}`}
            className="group bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-primary-orange/60 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
          >
            <div className="h-36 overflow-hidden bg-white p-2 flex items-center justify-center border-b border-slate-100">
              <img
                src={rel.image}
                alt={rel.name}
                loading="lazy"
                className="w-full h-full object-contain lg:object-fill group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3.5">
              <p className="text-[11px] font-bold text-primary-orange uppercase tracking-wider mb-1">
                {rel.category}
              </p>
              <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary-blue transition-colors line-clamp-2">
                {rel.name}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
