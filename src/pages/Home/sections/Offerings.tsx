import React from 'react';
import {
  Sun,
  PackageCheck,
  Zap,
  Gauge,
  ShieldCheck,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../../data/servicesData';

const iconMap: Record<string, React.ElementType> = {
  'solar-epc': Sun,
  'solar-kits': PackageCheck,
  inverters: Zap,
  'energy-meters': Gauge,
  'bos-protection': ShieldCheck,
  'engineering-support': Wrench,
};

interface BusinessVerticalsProps {
  onOpenContact?: () => void;
}

export const BusinessVerticals: React.FC<BusinessVerticalsProps> = () => {
  return (
    <section
      id="services"
      className="py-16 lg:py-20 bg-linear-to-b from-blue-50/40 via-slate-50/80 to-white border-b border-slate-200 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8  relative z-10">
        {/* Centered Header Matching Reference */}
        <div className="text-center max-w-2xl mx-auto mb-12 relative pt-4">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-18 left-1/2 -translate-x-1/2 text-6xl sm:text-[180px] font-extrabold tracking-tight text-transparent opacity-90 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.8px #e2e8f0' }}
          >
            Products
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-7 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                End-to-End Solar &amp; Electrical Solutions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              What We <span className="text-primary-blue">Offer You</span>
            </h2>
          </div>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.id] || Sun;
            return (
              <Link
                key={service.id}
                to={`/product/${service.id}`}
                className="group bg-white rounded-xl border border-slate-200/80 shadow-[0_14px_35px_-6px_rgba(15,23,42,0.18)] hover:shadow-[0_22px_45px_-8px_rgba(32,58,150,0.28)] hover:border-primary-orange/50 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
              >
                {/* Top Product Image */}
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BusinessVerticals;
