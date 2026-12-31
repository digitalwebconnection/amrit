import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import type { ProductRecord } from '../types';

interface ProductCardProps {
  product: ProductRecord;
  onGetQuote?: (productName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onGetQuote }) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200/90 shadow-[0_14px_35px_-6px_rgba(15,23,42,0.18)] hover:shadow-[0_22px_45px_-8px_rgba(32,58,150,0.28)] hover:border-primary-orange/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <Link
        to={`/product/${product.slug}`}
        className="h-48 bg-white p-4 flex items-center justify-center border-b border-slate-100 relative overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={300}
          className="w-full h-full object-contain lg:object-fill group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-primary-blue text-[10px] font-bold border border-blue-100">
          <BadgeCheck size={11} className="text-primary-orange" />
          {product.brand}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-primary-orange mb-1">
            {product.category}
          </p>
          <Link to={`/product/${product.slug}`}>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-primary-blue transition-colors mb-2 line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          {onGetQuote ? (
            <button
              type="button"
              onClick={() => onGetQuote(product.name)}
              className="uiverse-hover-fill uiverse-hover-fill-blue flex-1 min-h-[44px] lg:min-h-0 py-2.5 px-3 rounded-lg bg-primary-orange text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Get Quote
            </button>
          ) : (
            <Link
              to={`/product/${product.slug}`}
              className="flex-1 min-h-[44px] lg:min-h-0 flex items-center justify-center text-center py-2.5 px-3 rounded-lg bg-primary-blue hover:bg-primary-orange text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Read More
            </Link>
          )}
          <Link
            to={`/product/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="p-2.5 min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-primary-blue text-slate-700 hover:text-white transition-colors"
          >
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
