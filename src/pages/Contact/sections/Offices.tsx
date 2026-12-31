import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Warehouse, Building2, Mail } from 'lucide-react';

export const Offices: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const officeCards = [
    {
      icon: Warehouse,
      title: 'Head Office & Supply Depot',
      lines: [
        'Ground Floor, Mecleodguda, Backside Mamta Sweets, No 1, H, 8-107, PG Road, beside Marwadi School, Secunderabad, Telangana 500003',
        'For Services : +91 97007 05020',
      ],
      highlight: 'info@amritelectricals.com',
      footer: 'MON-SAT : 9:30AM - 7:00PM',
    },
    {
      icon: Building2,
      title: 'Regional Dispatch Desk',
      lines: [
        'Serving Telangana, Andhra Pradesh & Maharashtra solar EPCs with palletized Tier-1 OEM dispatch.',
        'Ex-Stock Readiness • 1–25 kW Solar KITs',
      ],
      highlight: 'info@amritelectricals.com',
      footer: 'FOR SALES : +91 97007 05020',
    },
    {
      icon: Mail,
      title: 'Mail us',
      lines: ['Sales & Enquiries : info@amritelectricals.com'],
      highlight: 'info@amritelectricals.com',
      footer: 'SUPPORT : +91 97007 05020',
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Centered Header Matching Reference */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 relative pt-4"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-4 left-1/2 -translate-x-1/2 text-6xl sm:text-7xl font-extrabold tracking-tight text-transparent opacity-70 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            Branch
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                Our PAN INDIA Services
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Our <span className="text-primary-blue">Offices</span>
            </h2>
          </div>
        </motion.div>

        {/* 3 Floating-Icon Office Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 pt-4">
          {officeCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-white rounded-xl border border-slate-200/90 shadow-[0_14px_35px_-6px_rgba(15,23,42,0.64)] hover:shadow-[0_22px_45px_-8px_rgba(32,58,150,0.84)] hover:border-primary-orange/60 p-7 pt-10 transition-all duration-300"
              >
                {/* Overlapping Top-Left Circular Icon Badge */}
                <div className="-mt-16 mb-5 w-16 h-16 rounded-full bg-primary-blue group-hover:bg-primary-orange border-4 border-white shadow-md flex items-center justify-center text-white transition-colors duration-300">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 pb-2 mb-3 border-b-4 border-blue-100 group-hover:border-primary-orange/40 transition-colors">
                  {card.title}
                </h3>

                <div className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                  {card.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="text-primary-orange font-semibold">{card.highlight}</p>
                </div>

                <p className="text-xs font-bold text-primary-blue uppercase tracking-wide pt-1">
                  {card.footer}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Offices;
