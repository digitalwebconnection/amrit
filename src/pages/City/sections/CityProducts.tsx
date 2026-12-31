import React from 'react';
import ProductCard from '../../../components/ProductCard';
import { productsData } from '../../../data/products';
import type { CityInfo } from '../../../types';

interface CityProductsProps {
  city: CityInfo;
  onOpenContact?: (productName?: string) => void;
}

export const CityProducts: React.FC<CityProductsProps> = ({ city, onOpenContact }) => {
  const featured = productsData.slice(0, 3);

  return (
    <section className="py-14 bg-slate-50 border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
            Featured Solar Equipment in <span className="text-primary-blue">{city.name}</span>
          </h2>
          <p className="text-sm text-slate-600">{city.localCopy}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} onGetQuote={onOpenContact} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CityProducts;
