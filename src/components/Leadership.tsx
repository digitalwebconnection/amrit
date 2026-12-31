import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const leadershipTeam = [
  {
    name: 'Amritpal Singh',
    role: 'Founder & Managing Director',
    image: '/images/amritpal_singh.webp',
    initials: 'AS',
  },
  {
    name: 'Rajesh Sharma',
    role: 'Head of Solar Engineering',
    image: '',
    initials: 'RS',
  },
  {
    name: 'Priya Nair',
    role: 'Supply Chain & OEM Lead',
    image: '',
    initials: 'PN',
  },
  {
    name: 'Vikram Reddy',
    role: 'Commercial EPC Manager',
    image: '',
    initials: 'VR',
  },
];

export const Leadership: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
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
            className="pointer-events-none select-none absolute -top-18 left-1/2 -translate-x-1/2 text-5xl sm:text-[180px] font-extrabold tracking-tight text-transparent opacity-100 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            Leadership
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                Expert Team Members
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Our <span className="text-primary-blue">Leadership</span>
            </h2>
          </div>
        </motion.div>

        {/* 4-Column Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7  lg:gap-8">
          {leadershipTeam.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group text-center shadow-[0_14px_35px_-6px_rgba(15,23,42,0.42)] group-hover:shadow-[0_22px_45px_-8px_rgba(32,58,150,0.32)] pb-10"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 border border-slate-200  group-hover:border-primary-orange/60 transition-all duration-300 mb-4">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary-blue via-[#1b3282] to-[#12225E] flex items-center justify-center text-white text-4xl font-extrabold group-hover:scale-105 transition-transform duration-500">
                    {member.initials}
                  </div>
                )}

                {/* Animated Bottom Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary-orange to-primary-blue transition-all duration-300"
                />
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-primary-blue transition-colors">
                {member.name}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-primary-orange mt-0.5">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
