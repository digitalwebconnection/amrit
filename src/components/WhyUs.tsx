import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CircleDot } from 'lucide-react';

const SolarPanelSunIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="24" cy="9" r="3.5" />
    <path d="M24 2v2M24 14v2M17 9h2M29 9h2M19 4.5l1.4 1.4M27.6 12.1L29 13.5M29 4.5l-1.4 1.4M20.4 12.1L19 13.5" />
    <path d="M12 20h24l4 15H8l4-15z" />
    <path d="M10 27.5h28M19 20l-1.5 15M29 20l1.5 15M24 35v7M17 42h14" />
  </svg>
);

const SolarHouseIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 22L24 8l18 14" />
    <path d="M10 20v19h28V20" />
    <path d="M15 15l9-7 9 7-9 4-9-4z" />
    <rect x="19" y="27" width="10" height="12" rx="1" />
    <path d="M14 27h2v4h-2zM32 27h2v4h-2z" />
  </svg>
);

const EcoBulbIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M24 4v3M10 10l2.2 2.2M38 10l-2.2 2.2M5 22h3M40 22h3" />
    <path d="M17 32c-2.5-2-4-5-4-8.5a11 11 0 1 1 22 0c0 3.5-1.5 6.5-4 8.5-.7.6-1 1.4-1 2.3V36H18v-1.7c0-.9-.3-1.7-1-2.3z" />
    <path d="M19 40h10M21 44h6" />
    <path d="M24 29c0-5 3-8 6-8 0 4-2 7-6 8zM24 29c0-4-2.5-6.5-5-6.5 0 3.5 1.8 5.5 5 6.5z" />
  </svg>
);

const pillars = [
  {
    icon: SolarPanelSunIcon,
    title: 'Our Vision',
    text: "Strive to supply the world's best solar and electrical products in terms of quality, price, and performance.",
  },
  {
    icon: SolarHouseIcon,
    title: 'Our Mission',
    text: "To be India's most reliable authorized distributor of Tier-1 solar energy and electrical BOS products.",
  },
  {
    icon: EcoBulbIcon,
    title: 'Our AIM',
    text: 'Provide comprehensive solar solutions and empower a cleaner, greener, and energy-independent future.',
  },
];

const bullets = [
  'Amrit Electricals has an in-house team of trained engineers to support solar installers, electrical contractors, and commercial EPC projects.',
  'To support small and medium solar system integrators, we supply pre-engineered 1-Box Solar KITs from 1 kW to 25 kW—eliminating multi-vendor sourcing delays with ready ex-stock dispatch from Secunderabad.',
];

export const WhyUs: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className=" mx-auto px-4 sm:px-6 lg:px-4 max-w-7xl relative z-10">
        {/* Centered Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 relative pt-4"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-14 left-1/2 -translate-x-1/2 text-6xl sm:text-[170px] font-extrabold tracking-tight text-transparent opacity-100 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            Features
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                20+ Years Of Excellence
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Why <span className="text-primary-blue">Amrit Electricals ?</span>
            </h2>
          </div>
        </motion.div>

        {/* 2 Feature Bullet Points */}
        <div className="max-w-7xl mx-auto space-y-3 mb-12">
          {bullets.map((text, idx) => (
            <motion.div
              key={idx}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed"
            >
              <CircleDot size={18} className="text-primary-blue shrink-0 mt-1" />
              <p>{text}</p>
            </motion.div>
          ))}
        </div>

        {/* 3 Animated Cards with Clean Outline Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden bg-white rounded-lg p-7 border border-slate-200 hover:border-primary-orange/70 shadow-xs hover:shadow-[0_18px_40px_-10px_rgba(32,58,150,0.2)] transition-all duration-300"
              >
                {/* Soft Brand Gradient Wash on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-50/60 via-transparent to-orange-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Animated Bottom Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary-orange to-primary-blue transition-all duration-400 ease-out"
                />

                <div className="relative z-10">
                  <div className="text-primary-blue group-hover:text-primary-orange mb-5 transition-colors duration-300">
                    <Icon className="w-12 h-12 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-blue transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
