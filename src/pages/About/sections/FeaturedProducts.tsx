import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Sun, Zap, PackageCheck, ArrowRight } from 'lucide-react';
import { productsData } from '../../../data/products';

const featuredConfig = [
  { slug: 'adani-elan-shine-series', icon: Sun },
  { slug: 'polycab-grid-tie-solar-inverters', icon: Zap },
  { slug: 'solar-kit', icon: PackageCheck },
];

interface FeaturedProductsProps {
  onOpenContact?: (productName?: string) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = () => {
  const shouldReduceMotion = useReducedMotion();

  const featured = featuredConfig
    .map((cfg) => {
      const product = productsData.find((p) => p.slug === cfg.slug);
      return product ? { ...product, icon: cfg.icon } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="py-16 lg:py-20   bg-linear-to-b from-blue-50/50 via-slate-50/80 to-white border-t border-slate-200 relative overflow-hidden">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Centered Header Matching Reference */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 relative pt-4"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-18 left-1/2 -translate-x-1/2 text-6xl sm:text-[180px] font-extrabold tracking-tight text-transparent opacity-100 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            Products
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                We Add Value To Your Solar System
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              What We <span className="text-primary-blue">Offer You</span>
            </h2>
          </div>
        </motion.div>

        {/* 3-Column Animated Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {featured.map((prod, idx) => {
            const Icon = prod.icon;
            return (
              <motion.div
                key={prod.slug}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  to={`/product/${prod.slug}`}
                  className="group bg-white rounded-xl border border-slate-200/80 shadow-[0_14px_35px_-6px_rgba(15,23,42,0.46)] hover:shadow-[0_22px_45px_-8px_rgba(32,58,150,0.28)] hover:border-primary-orange/60 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  {/* Top Product Image */}
                  <div className="relative w-full h-52 overflow-hidden bg-white flex items-center justify-center border-b border-slate-100">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      loading="lazy"
                      className="w-full h-full object-contain lg:object-fill transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping Circular Icon Badge */}
                  <div className="-mt-8 mx-auto relative z-10 w-16 h-16 rounded-full bg-primary-blue group-hover:bg-primary-orange border-4 border-white shadow-md flex items-center justify-center text-white transition-colors duration-300">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  {/* Centered Card Body */}
                  <div className="px-6 pt-4 pb-6 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-blue transition-colors mb-2.5">
                        {prod.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {prod.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-orange group-hover:text-primary-blue transition-colors">
                        <span>Read More</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
