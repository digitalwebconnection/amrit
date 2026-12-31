import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const Intro: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* LEFT COLUMN: Solar & Product Ecosystem Image */}
        <div className="lg:col-span-6">
          <div className=" overflow-hidden shadow-xl shadow-black border border-slate-200 bg-white">
            <img
              src="/generated/product-sets/amrit_about_depot.webp"
              alt="Amrit Electricals Wholesale Solar Depot & Engineering"
              loading="lazy"
              width={1200}
              height={900}
              className="w-full h-auto aspect-4/3 object-cover"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Eyebrow, Two-Tone Heading, Paragraphs & Checkmarks */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-0.5 bg-primary-orange rounded-full" />
            <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
              Sustainable, Reliable &amp; Affordable Energy!
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-5 leading-tight">
            We Provide Complete{' '}
            <span className="text-primary-blue">Solar Solution As Per Your Need</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
            <strong>Amrit Electricals</strong> is a one-stop solution for all product requirements across Solar Rooftop Projects. Headquartered at PG Road, Secunderabad, we are committed to supplying Tier-1 Adani Solar modules, Polycab inverters &amp; DC cables, and Secure DLMS net-meters.
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
            Backed by 20+ years of electrical expertise and an in-house team of trained engineers, we supply pre-engineered 1-Box Solar KITs from 1 kW to 25 kW—eliminating multi-vendor sourcing delays with ready ex-stock dispatch for EPCs, industries, and homeowners.
          </p>

          <ul className="space-y-2.5">
            <li className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
              <CheckCircle2 size={18} className="text-primary-blue shrink-0" />
              <span>Reliability, performance, and 100% genuine OEM supply</span>
            </li>
            <li className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
              <CheckCircle2 size={18} className="text-primary-blue shrink-0" />
              <span>Innovation, quality, and continuous engineering support</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Intro;
