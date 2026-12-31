import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import { productsData } from '../../data/products';
import ProductGrid from './sections/ProductGrid';
import Pagination from './sections/Pagination';

interface ShopProps {
  onOpenContact: (productName?: string) => void;
}

const ITEMS_PER_PAGE = 12;

export const Shop: React.FC<ShopProps> = ({ onOpenContact }) => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const filteredProducts = useMemo(() => {
    if (!query) return productsData;
    const q = query.toLowerCase();
    return productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title={query ? `Search: ${query} | Amrit Electricals` : 'Solar Products & BOS Catalog | Amrit Electricals'}
        description="Browse 32 Tier-1 solar products: Adani Solar modules, Polycab inverters & DC cables, Secure DLMS net-meters, CITEL SPDs, ACDB/DCDB panels & Solar KITs."
        noindex={Boolean(query)}
      />
      <PageBanner
        title={query ? `Search: "${query}"` : 'Products'}
        breadcrumbs={
          query
            ? [{ label: 'Products', href: '/shop' }, { label: `Search: ${query}` }]
            : [{ label: 'Products' }]
        }
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-10 lg:py-14">
        {paginatedProducts.length > 0 ? (
          <>
            <ProductGrid
              products={paginatedProducts}
              onGetQuote={(name) => onOpenContact(name)}
            />

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center max-w-lg mx-auto">
            <p className="text-lg font-bold text-slate-900 mb-2">
              No products matched &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-slate-600 mb-5">
              Try another keyword or browse our full catalog of 32 solar and electrical products.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary-orange hover:bg-primary-blue text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              View All Products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default Shop;
