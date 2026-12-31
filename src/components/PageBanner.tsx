import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  bgImage?: string;
  breadcrumbs: BreadcrumbItem[];
}

const getRouteBannerImage = (pathname: string): string => {
  if (pathname.startsWith('/about-us')) return '/images/about_hero_banner.webp';
  if (pathname.startsWith('/shop') || pathname.startsWith('/product/')) {
    return '/images/product_hero_banner.webp';
  }
  if (pathname.startsWith('/gallery')) return '/images/projects/project_commercial_rooftop.webp';
  if (pathname.startsWith('/career')) return '/images/solar_epc_engineering.webp';
  if (pathname.startsWith('/news') || pathname.startsWith('/category/')) {
    return '/images/blogs/blog_1.webp';
  }
  if (pathname.startsWith('/contact')) return '/images/contact_hero_banner.webp';
  if (pathname.startsWith('/adani-solar-partner-in-')) return '/images/stats_solar_bg.webp';
  return '/images/commercial_solar_rooftop.webp';
};

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  bgImage,
  breadcrumbs,
}) => {
  const { pathname } = useLocation();
  const resolvedBgImage = bgImage || getRouteBannerImage(pathname);

  return (
    <>
      <section className="relative h-52 sm:h-64 md:h-72 w-full overflow-hidden bg-slate-900 flex items-center justify-center">
        <img
          src={resolvedBgImage}
          alt={title}
          width={1920}
          height={600}
          className="absolute inset-0 w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12225E]/40 via-primary-blue/40 to-[#12225E]/40" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight drop-shadow-md">
            {title}
          </h1>
         
        </div>
      </section>

      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-3.5">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs sm:text-sm">
            <Link
              to="/"
              className="text-primary-blue hover:text-primary-orange font-semibold transition-colors"
            >
              Amrit Electricals
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight size={14} className="text-slate-400" />
                {crumb.href && idx < breadcrumbs.length - 1 ? (
                  <Link
                    to={crumb.href}
                    className="text-slate-500 hover:text-primary-orange font-medium transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-primary-orange font-semibold uppercase tracking-wide">
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default PageBanner;
