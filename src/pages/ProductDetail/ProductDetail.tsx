import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, PhoneCall, Search, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import EnquiryForm from '../../components/EnquiryForm';
import NotFound from '../NotFound/NotFound';
import { productsData } from '../../data/products';
import { servicesData } from '../../data/servicesData';
import ProductGallery from './sections/ProductGallery';
import SpecTable from './sections/SpecTable';
import ProductInfo from './sections/ProductInfo';
import RelatedProducts from './sections/RelatedProducts';
import { generateDatasheetPdf } from '../../utils/generateDatasheetPdf';

const categoryBannerMap: Record<string, string> = {
  'Solar Panels': '/images/product_hero_banner.webp',
  'Solar Inverters': '/images/services/solar_inverters.webp',
  'Grid-Tie & Hybrid': '/images/services/solar_inverters.webp',
  'Distribution Panels': '/images/services/bos_protection.webp',
  'Switchgear & Protection': '/images/services/bos_protection.webp',
  'Electrical Protection': '/images/services/bos_protection.webp',
  'Energy Meters & CTs': '/images/projects/project_dlms_metering.webp',
  'DISCOM Statutory Sync': '/images/projects/project_dlms_metering.webp',
  'Surge Protection Devices': '/hero/products/citel_spd.webp',
  'DC Cables': '/images/projects/project_inverter_scada.webp',
  'Solar Kits': '/hero/products/solar_kit.webp',
  '1-Box Complete Solution': '/hero/products/solar_kit.webp',
  'Residential & Commercial': '/images/services/solar_rooftop.webp',
  'Turnkey Technical Support': '/images/services/solar_engineering.webp',
};

interface ProductDetailProps {
  onOpenContact?: (productName?: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ onOpenContact }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sidebarSearch, setSidebarSearch] = useState('');

  const catalogMatch = productsData.find((p) => p.slug === id);
  const serviceMatch = servicesData.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!catalogMatch && !serviceMatch) {
    return <NotFound />;
  }

  const product = catalogMatch
    ? {
      slug: catalogMatch.slug,
      name: catalogMatch.name,
      category: catalogMatch.category,
      brand: catalogMatch.brand,
      image: catalogMatch.image,
      gallery: catalogMatch.gallery,
      description: catalogMatch.description,
      detailedDescription: catalogMatch.detailedDescription,
      specs: catalogMatch.specs,
      highlights: catalogMatch.highlights,
    }
    : {
      slug: serviceMatch!.id,
      name: serviceMatch!.title,
      category: serviceMatch!.category,
      brand: serviceMatch!.brand,
      image: serviceMatch!.image,
      gallery: [serviceMatch!.image],
      description: serviceMatch!.description,
      detailedDescription: serviceMatch!.detailedDescription,
      specs: serviceMatch!.specs,
      highlights: serviceMatch!.highlights,
    };

  const currentIdx = Math.max(
    0,
    productsData.findIndex((item) => item.slug === product.slug)
  );
  const prevProduct = productsData[(currentIdx - 1 + productsData.length) % productsData.length];
  const nextProduct = productsData[(currentIdx + 1) % productsData.length];
  const relatedProducts = productsData.filter((item) => item.slug !== product.slug).slice(0, 3);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    url: `https://www.amritelectricals.com/product/${product.slug}`,
    description: product.description,
    brand: { '@type': 'Brand', name: product.brand },
    category: product.category,
    image: `https://www.amritelectricals.com${product.image}`,
  };

  const handleDownloadDatasheet = async () => {
    try {
      await generateDatasheetPdf(product);
      toast.success(`Downloaded PDF datasheet for ${product.name}`);
    } catch {
      toast.error('Unable to generate PDF datasheet. Please try again.');
    }
  };

  const handleSidebarSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return;
    const match = productsData.find(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q)
    );
    if (match) {
      navigate(`/product/${match.slug}`);
      setSidebarSearch('');
    } else {
      navigate(`/shop?q=${encodeURIComponent(sidebarSearch.trim())}`);
    }
  };

  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title={`${product.name} | Amrit Electricals`}
        description={product.description}
        ogImage={`https://www.amritelectricals.com${product.image}`}
        schema={productSchema}
      />
      <PageBanner
        title={product.name}
        badge={product.category}
        bgImage={categoryBannerMap[product.category] || product.image || '/images/product_hero_banner.webp'}
        breadcrumbs={[{ label: 'Products', href: '/shop' }, { label: product.name }]}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
              <div className="md:col-span-5">
                <ProductGallery title={product.name} images={product.gallery} />
              </div>
              <div className="md:col-span-7">
                <SpecTable specs={product.specs} />
              </div>
            </div>

            <ProductInfo
              title={product.name}
              brand={product.brand}
              category={product.category}
              detailedDescription={product.detailedDescription}
              highlights={product.highlights}
              onDownloadDatasheet={handleDownloadDatasheet}
              onGetQuote={onOpenContact ? () => onOpenContact(product.name) : undefined}
            />

            <RelatedProducts items={relatedProducts} />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to={`/product/${prevProduct.slug}`}
                className="flex items-center gap-3 px-5 py-3.5 rounded-lg bg-primary-blue hover:bg-primary-orange text-white transition-colors shadow-sm"
              >
                <ChevronLeft size={18} className="shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-blue-100">Previous Product</p>
                  <p className="text-sm font-bold truncate">{prevProduct.name}</p>
                </div>
              </Link>

              <Link
                to={`/product/${nextProduct.slug}`}
                className="flex items-center justify-between gap-3 px-5 py-3.5 rounded-lg bg-primary-blue hover:bg-primary-orange text-white transition-colors shadow-sm text-right"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-wider text-blue-100">Next Product</p>
                  <p className="text-sm font-bold truncate">{nextProduct.name}</p>
                </div>
                <ChevronRight size={18} className="shrink-0" />
              </Link>
            </div>
          </div>

          <EnquiryForm title={`Enquire About ${product.name}`} />
        </div>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <form onSubmit={handleSidebarSearch} className="flex gap-2">
              <input
                type="search"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-base lg:text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
              />
              <button
                type="submit"
                className="px-4 py-2 min-h-[44px] lg:min-h-0 rounded-lg bg-primary-blue hover:bg-primary-orange text-white text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <Search size={15} />
                <span>Search</span>
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Popular Products</h3>
              <Link to="/shop" className="text-xs font-bold text-primary-orange hover:text-primary-blue">
                View All (32)
              </Link>
            </div>
            <ul className="space-y-1.5">
              {productsData.slice(0, 8).map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/product/${item.slug}`}
                    className={`flex items-center justify-between min-h-[44px] lg:min-h-0 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${item.slug === product.slug
                        ? 'bg-blue-50 text-primary-blue font-bold border-l-4 border-primary-orange'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-primary-orange'
                      }`}
                  >
                    <span className="truncate">{item.name}</span>
                    <ArrowRight size={14} className="shrink-0 opacity-70" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-linear-to-br from-[#16286b] via-primary-blue to-[#0f172a] text-white p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-orange mb-1">
              Secunderabad Supply Depot
            </p>
            <h3 className="text-xl font-bold mb-2">Need Wholesale Pricing?</h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-5">
              Speak directly with our solar &amp; electrical sales desk for bulk quotes and ex-stock dispatch.
            </p>
            <a
              href="tel:+919700705020"
              className="flex items-center justify-center gap-2 w-full min-h-[44px] lg:min-h-0 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm mb-3 transition-colors"
            >
              <PhoneCall size={16} className="text-primary-orange" />
              <span>+91 97007 05020</span>
            </a>
            {onOpenContact && (
              <button
                type="button"
                onClick={() => onOpenContact(product.name)}
                className="w-full min-h-[44px] lg:min-h-0 py-2.5 rounded-lg bg-primary-orange hover:bg-white hover:text-primary-blue text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Get Quote
              </button>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default ProductDetail;
