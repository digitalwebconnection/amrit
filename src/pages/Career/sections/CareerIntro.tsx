import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import logo from '../../../assets/logo.webp';

export const CareerIntro: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-xl overflow-hidden shadow-[0_16px_40px_-10px_rgba(32,58,150,0.2)] border border-slate-200 bg-white group"
    >
      <img
        src="/images/career_hiring_banner.webp"
        alt="Amrit Electricals - We're Hiring, Join Our Team"
        loading="lazy"
        width={1200}
        height={900}
        className="w-full h-auto aspect-4/3 object-cover group-hover:scale-[1.02] transition-transform duration-500"
      />

      {/* Original Website Logo Overlay */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#f8fafc] px-3 py-1.5 rounded-md">
        <img
          src={logo}
          alt="Amrit Electricals Logo"
          className="h-8 sm:h-10 w-auto object-contain"
        />
      </div>
    </motion.div>
  );
};

export default CareerIntro;
