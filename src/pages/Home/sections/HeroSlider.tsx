import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight, ChevronLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface HeroProps {
  onOpenContact?: () => void;
}

interface HeroBannerItem {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
}

const SLIDE_INTERVAL_MS = 5500;
const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Herohm: React.FC<HeroProps> = ({ onOpenContact }) => {
  const shouldReduceMotion = useReducedMotion();

  const banners: HeroBannerItem[] = [
    {
      id: 'polycab-inverter',
      image: '/hero/products/inverter_polycab.webp',
      alt: 'Polycab Grid-Tie Inverters Banner',
      eyebrow: 'Authorized Polycab Channel Partner',
      title: 'Polycab Grid-Tie Inverters',
      description: 'High-efficiency string and commercial inverters engineered for reliable solar power conversion.',
    },
    {
      id: 'solar-kits',
      image: '/hero/products/solar_kit.webp',
      alt: 'Turnkey Solar KITs Banner',
      eyebrow: 'Residential & Commercial Solar',
      title: 'Turnkey Solar KITs (1–25 kW)',
      description: 'Complete 1-box solar solutions with panels, inverters, and BOS components ready for installation.',
    },
    {
      id: 'acdb-dcdb',
      image: '/hero/products/acdb_dcdb.webp',
      alt: 'ACDB & DCDB Distribution Panels Banner',
      eyebrow: 'Precision Protection & Control',
      title: 'ACDB & DCDB Distribution Panels',
      description: 'Pre-wired, weatherproof AC and DC distribution boxes built for maximum system safety.',
    },
    {
      id: 'dlms-meters',
      image: '/hero/products/dlms_meter.webp',
      alt: 'DLMS Net-Meters Banner',
      eyebrow: 'Authorized Secure Meters Partner',
      title: 'DLMS Net-Meters & CTs',
      description: 'DISCOM-approved bidirectional solar net-meters for accurate energy monitoring and billing.',
    },
    {
      id: 'dc-cables',
      image: '/hero/products/dc_cables.webp',
      alt: 'Polycab Solar DC Cables Banner',
      eyebrow: 'UV & Weather Resistant Cabling',
      title: 'Polycab Solar DC Cables',
      description: 'TÜV-certified, electron-beam cross-linked solar cables designed for 25+ years of outdoor durability.',
    },
    {
      id: 'citel-spd',
      image: '/hero/products/citel_spd.webp',
      alt: 'CITEL Surge Protectors Banner',
      eyebrow: 'Advanced Lightning & Surge Defense',
      title: 'CITEL Surge Protectors',
      description: 'Type 1+2 and Type 2 AC/DC surge protection devices safeguarding critical solar investments.',
    },
    {
      id: 'chemical-earthing',
      image: '/hero/products/chemical_earthing.webp',
      alt: 'Chemical Earthing & BOS Banner',
      eyebrow: 'Complete Balance of System Supply',
      title: 'Chemical Earthing & BOS',
      description: 'Maintenance-free earthing electrodes, lightning arresters, and HT/LT electrical accessories.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextBanner = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const prevBanner = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  // Auto-change banner every 5.5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextBanner, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextBanner]);

  const currentBanner = banners[activeIndex];

  const textContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.38,
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
    exit: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        staggerDirection: -1,
      },
    },
  };

  const textItemVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : { opacity: 0, x: 48 },
    visible: shouldReduceMotion
      ? { opacity: 1, transition: { duration: 0.25 } }
      : {
          opacity: 1,
          x: 0,
          transition: { duration: 0.65, ease: EASE_CINEMATIC },
        },
    exit: shouldReduceMotion
      ? { opacity: 0, transition: { duration: 0.2 } }
      : {
          opacity: 0,
          x: -28,
          transition: { duration: 0.3, ease: EASE_CINEMATIC },
        },
  };

  const handleLearnMore = () => {
    const servicesEl = document.querySelector('#services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[420px] h-[55dvh] sm:min-h-[480px] sm:h-[68dvh] md:min-h-[520px] md:h-[78dvh] lg:h-[88vh] overflow-hidden bg-slate-950 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ================= CINEMATIC IMAGE SLIDER ================= */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentBanner.id}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.08 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1, transition: { duration: 0.4 } }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: {
                      opacity: { duration: 0.9, ease: EASE_CINEMATIC },
                      scale: { duration: 5.5, ease: 'easeOut' },
                    },
                  }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.4 } }
                : {
                    opacity: 0,
                    scale: 1.03,
                    transition: {
                      opacity: { duration: 0.85, ease: EASE_CINEMATIC },
                      scale: { duration: 0.85, ease: EASE_CINEMATIC },
                    },
                  }
            }
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src={currentBanner.image}
              alt={currentBanner.alt}
              loading={activeIndex === 0 ? 'eager' : 'lazy'}
              width={1920}
              height={1080}
              className="w-full h-full object-cover lg:object-fill object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle left-side scrim for text legibility without obscuring banner visuals */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-950/80 to-transparent pointer-events-none z-10"
        />
      </div>

      {/* ================= SEQUENTIAL HERO CONTENT ================= */}
      <div className="relative z-20 container mx-auto h-full px-12 sm:px-16 md:px-20 py-10 pb-14 lg:py-0 flex items-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner.id}
            variants={textContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-3xl text-white pointer-events-auto"
          >
            {/* Eyebrow */}
            <motion.div
              variants={textItemVariants}
              className="inline-flex items-center gap-3 mb-4 sm:mb-5"
            >
              <span className="w-5 h-5 rounded-full border-2 border-primary-orange flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-white" />
              </span>
              <span className="text-sm sm:text-base md:text-lg font-semibold tracking-wide text-slate-100">
                {currentBanner.eyebrow}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={textItemVariants}
              className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl  font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-md mb-3 sm:mb-5"
            >
              {currentBanner.title}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={textItemVariants}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-100 leading-relaxed max-w-2xl mb-6 sm:mb-8"
            >
              {currentBanner.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={textItemVariants}
              className="flex flex-wrap items-center gap-3.5 sm:gap-5"
            >
              <button
                type="button"
                onClick={handleLearnMore}
                className="group/btn inline-flex items-center gap-3 pl-5 pr-2.5 py-2 min-h-[44px] sm:pl-7 sm:pr-3.5 sm:py-3 rounded-full bg-primary-blue/90 hover:bg-primary-blue border border-primary-orange/75 hover:border-primary-orange text-white text-sm sm:text-base font-semibold shadow-lg shadow-primary-blue/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer backdrop-blur-sm"
              >
                <span>Learn More</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary-orange text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-300">
                  <ArrowRight size={16} />
                </span>
              </button>

              {onOpenContact && (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group/quote inline-flex items-center gap-3 pl-5 pr-2.5 py-2 min-h-[44px] sm:pl-7 sm:pr-3.5 sm:py-3 rounded-full bg-linear-to-r from-primary-orange to-[#d96b12] hover:from-primary-blue hover:to-[#16286b] border border-white/25 text-white text-sm sm:text-base font-semibold shadow-lg shadow-primary-orange/35 hover:shadow-primary-blue/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <span>Get A Quote</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-primary-orange group-hover/quote:text-primary-blue flex items-center justify-center group-hover/quote:rotate-45 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ================= NAVIGATION ARROWS ================= */}
      <button
        type="button"
        onClick={prevBanner}
        aria-label="Previous Slide"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-primary-orange text-white flex items-center justify-center transition-all duration-300 backdrop-blur-xs border border-white/20 shadow-lg cursor-pointer opacity-80 hover:opacity-100 hover:scale-105"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        onClick={nextBanner}
        aria-label="Next Slide"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-primary-orange text-white flex items-center justify-center transition-all duration-300 backdrop-blur-xs border border-white/20 shadow-lg cursor-pointer opacity-80 hover:opacity-100 hover:scale-105"
      >
        <ChevronRight size={24} />
      </button>

      {/* ================= SLIDE INDICATORS ================= */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {banners.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${item.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`relative after:content-[''] after:absolute after:-inset-y-4 after:-inset-x-1 h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                isActive
                  ? 'w-8 bg-primary-orange'
                  : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Herohm;
