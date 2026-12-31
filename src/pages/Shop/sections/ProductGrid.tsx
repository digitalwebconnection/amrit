import React from 'react';
import ProductCard from '../../../components/ProductCard';
import type { ProductRecord } from '../../../types';

interface ProductGridProps {
  products: ProductRecord[];
  onGetQuote: (productName: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onGetQuote,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} onGetQuote={onGetQuote} />
      ))}
    </div>
  );
};

export default ProductGrid;
