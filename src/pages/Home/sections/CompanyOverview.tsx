import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProductShowcaseProps {
  onOpenContact?: () => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ onOpenContact }) => {
  const handleAction = () => {
    if (onOpenContact) {
      onOpenContact();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="equipment"
      className="py-16 lg:py-20 bg-white text-slate-900 border-b border-slate-200 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: COMPANY OVERVIEW & LEADERSHIP (Matching Reference Layout) */}
          <div className="lg:col-span-6 relative pt-6">
            {/* Subtle Outlined Watermark Background */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-8 left-0 text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-transparent opacity-80"
              style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
            >
              About
            </span>

            <div className="relative z-10">
              {/* Eyebrow with Horizontal Accent Line */}
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-0.5 bg-primary-orange rounded-full" />
                <span className="text-xs sm:text-sm font-semibold text-primary-orange tracking-wide">
                  20+ Years Electrical &amp; Solar EPC Experience
                </span>
              </div>

              {/* Two-Tone Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-5">
                Company <span className="text-primary-blue">Overview</span>
              </h2>

              {/* Original Company & Partner Description */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                <strong className="text-slate-800 font-semibold">Amrit Electricals</strong> is an Authorized Channel Partner for{' '}
                <strong className="text-slate-800 font-semibold">Adani Solar</strong>,{' '}
                <strong className="text-slate-800 font-semibold">Polycab</strong> Inverters &amp; DC Cables,{' '}
                <strong className="text-slate-800 font-semibold">Secure</strong> DLMS Net-Meters, L&amp;T Switchgear, ACDB/DCDB Panels, CITEL SPDs, and Chemical Earthing &amp; Turnkey 1–25 kW Solar KITs.
              </p>

              {/* Bottom Row: Director Profile + CTA Button */}
              <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-orange/60 shadow-md bg-slate-100 shrink-0">
                    <img
                      src="/images/amritpal_singh.webp"
                      alt="Amritpal Singh - Founder & Managing Director"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/leadership_director.webp';
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      Amritpal Singh
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-500">
                      Founder &amp; MD - Amrit Electricals
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAction}
                  className="uiverse-hover-fill uiverse-hover-fill-blue inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary-orange text-white font-semibold text-sm rounded-lg shadow-md shadow-primary-orange/25 hover:shadow-primary-blue/25 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: GENERATED PARTNER & PRODUCT BANNER */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 group bg-slate-900">
              <img
                src="/generated/product-sets/amrit_partner_banner.webp"
                alt="Amrit Electricals - Authorized Channel Partner for Adani Solar, Polycab & Secure"
                loading="lazy"
                width={1200}
                height={900}
                className="w-full h-auto aspect-4/3 object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
