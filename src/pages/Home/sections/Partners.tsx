import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
import adani from '../../../assets/adani.webp';
import polycab from '../../../assets/polycab.webp';
import secure from '../../../assets/secure.webp';

interface PartnerLogo {
  id: string;
  name: string;
  img: string;
  direction: 'left' | 'top' | 'right';
}

const partnerLogos: PartnerLogo[] = [
  {
    id: 'polycab',
    name: 'Polycab Solar',
    img: polycab,
    direction: 'left',
  },
  {
    id: 'adani',
    name: 'Adani Solar',
    img: adani,
    direction: 'top',
  },
  {
    id: 'secure',
    name: 'SECURE Meters',
    img: secure,
    direction: 'right',
  },
];

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ChannelPatner: React.FC = () => {
  const [cycleKey, setCycleKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const triggerNext = useCallback(() => {
    setCycleKey((prev) => prev + 1);
  }, []);

  // Re-animate logos smoothly every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(triggerNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, triggerNext]);

  const getInitialOffset = (direction: PartnerLogo['direction']) => {
    if (shouldReduceMotion) return { opacity: 0 };
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -64, y: 0, scale: 0.96 };
      case 'top':
        return { opacity: 0, x: 0, y: -48, scale: 0.96 };
      case 'right':
        return { opacity: 0, x: 64, y: 0, scale: 0.96 };
    }
  };

  return (
    <section
      id="partners"
      className="py-16 lg:py-20 bg-white border-b border-slate-100 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 ">
        {/* Centered Header Matching Reference */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="w-10 h-0.5 bg-primary-orange mx-auto mb-3.5 rounded-full" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Authorised <br /> <span className="text-primary-blue">Channel Partners</span>
          </h2>
        </div>

        {/* Logo Row with Left / Right Arrows */}
        <div className="relative flex items-center justify-between gap-4 sm:gap-8">

          <div className="flex-1 min-h-28 sm:min-h-32 flex items-center justify-center overflow-hidden py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={cycleKey}
                className="w-full grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 items-center justify-items-center"
              >
                {partnerLogos.map((partner, idx) => (
                  <motion.div
                    key={partner.id}
                    initial={getInitialOffset(partner.direction)}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: shouldReduceMotion ? 0.3 : 0.85,
                        delay: shouldReduceMotion ? 0 : idx * 0.1,
                        ease: EASE_SMOOTH,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.94,
                      transition: {
                        duration: 0.35,
                        ease: EASE_SMOOTH,
                      },
                    }}
                    className="flex items-center justify-center w-full max-w-52 h-24 sm:h-50 px-4 transition-transform duration-300 hover:scale-105"
                  >
                    <img
                      src={partner.img}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-20 sm:max-h-40 w-auto object-contain"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>


        </div>
      </div>
    </section>
  );
};

export default ChannelPatner;
