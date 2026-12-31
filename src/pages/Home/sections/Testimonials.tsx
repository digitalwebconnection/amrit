import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Quote,
  Building2,
  Home,
  Wrench,
  Factory,
} from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
  icon: React.ElementType;
  content: string;
  rating: number;
  image: string;
  initials: string;
  avatarBg: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'ramesh-k',
    name: 'Ramesh Kulkarni',
    role: 'Homeowner',
    location: 'Secunderabad, TS',
    projectType: '5 kW Residential Solar',
    icon: Home,
    content:
      'Summer AC bills used to cross ₹8,000 every month. With our 5 kW Adani panel and Polycab inverter setup from Amrit Electricals, our last two bills came down to just the fixed meter charge.',
    rating: 5,
    image: '',
    initials: 'RK',
    avatarBg: 'from-[#203A96] to-[#12225E]',
  },
  {
    id: 'srinivas-r',
    name: 'Srinivas Rao',
    role: 'Manufacturing Unit Owner',
    location: 'Jeedimetla, Hyderabad',
    projectType: '50 kW Industrial Rooftop',
    icon: Factory,
    content:
      'Running heavy machinery during peak afternoon hours was eating into our margins. Their team sized the 50 kW plant around our daytime load and supplied all panels, inverters, and earthing in one go.',
    rating: 5,
    image: '',
    initials: 'SR',
    avatarBg: 'from-[#F18223] to-[#c9620d]',
  },
  {
    id: 'karthik-n',
    name: 'Karthik Naidu',
    role: 'Solar EPC Installer',
    location: 'Warangal, TS',
    projectType: '1-Box Turnkey Solar KIT',
    icon: Wrench,
    content:
      'Chasing four different vendors for panels, DC cables, and ACDB boxes used to delay our site handovers by weeks. Picking up ready 1-Box Solar KITs from Secunderabad cut our installation time in half.',
    rating: 5,
    image: '',
    initials: 'KN',
    avatarBg: 'from-[#203A96] to-[#1e40af]',
  },
  {
    id: 'farhan-s',
    name: 'Farhan Siddiqui',
    role: 'Commercial Complex Manager',
    location: 'Begumpet, Hyderabad',
    projectType: '25 kW Commercial Rooftop',
    icon: Building2,
    content:
      'We needed DISCOM-compliant DLMS net-meters and proper surge protection without back-and-forth during inspection. Everything from Secure meters to pre-wired ACDB/DCDB panels cleared inspection smoothly.',
    rating: 5,
    image: '',
    initials: 'FS',
    avatarBg: 'from-[#F18223] to-[#203A96]',
  },
  {
    id: 'anitha-v',
    name: 'Anitha Reddy',
    role: 'Homeowner',
    location: 'Kompally, Hyderabad',
    projectType: '3 kW On-Grid Rooftop',
    icon: Home,
    content:
      'I was worried about wiring quality and roof safety during monsoon season. Seeing genuine Polycab DC cables, neat conduit work, and CITEL surge arresters gave our family complete peace of mind.',
    rating: 5,
    image: '',
    initials: 'AR',
    avatarBg: 'from-[#203A96] to-[#12225E]',
  },
  {
    id: 'prakash-m',
    name: 'Prakash Mudiraj',
    role: 'Electrical Contractor',
    location: 'Kukatpally, Hyderabad',
    projectType: 'OEM Supply & BOS',
    icon: Wrench,
    content:
      'In urgent site breakdowns, stock availability matters most. Whenever we need Polycab inverters, Ashmor CTs, or chemical earthing kits on short notice, Amrit Electricals has them ready at the counter.',
    rating: 5,
    image: '',
    initials: 'PM',
    avatarBg: 'from-[#F18223] to-[#c9620d]',
  },
  {
    id: 'venkatesh-b',
    name: 'Venkatesh Babu',
    role: 'Cold Storage Operator',
    location: 'Vijayawada, AP',
    projectType: '100 kW Rooftop Solar',
    icon: Factory,
    content:
      'Cold storage compressors run non-stop in the heat, so power reliability is everything. Their engineers helped us with string sizing and SLD documentation, and the plant has been performing steadily.',
    rating: 5,
    image: '',
    initials: 'VB',
    avatarBg: 'from-[#F18223] to-[#d96b12]',
  },
  {
    id: 'madhukar-g',
    name: 'Madhukar Goud',
    role: 'Warehouse Facility Head',
    location: 'Shamshabad, Hyderabad',
    projectType: '75 kW Industrial Shed',
    icon: Building2,
    content:
      'From transparent wholesale pricing to timely material dispatch, the experience was straightforward. Our warehouse lighting and daytime operations now run largely on solar power.',
    rating: 5,
    image: '',
    initials: 'MG',
    avatarBg: 'from-[#203A96] to-[#172b73]',
  },
];

/* Magic UI BorderBeam adapted to framer-motion + brand palette
const BorderBeam: React.FC<{
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
}> = ({
  size = 180,
  duration = 7,
  colorFrom = '#F18223',
  colorTo = '#203A96',
  borderWidth = 2,
}) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--border-beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]"
    style={{ '--border-beam-width': `${borderWidth}px` } as React.CSSProperties}
  >
    <motion.div
      className="absolute aspect-square motion-reduce:hidden bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent"
      style={
        {
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          '--color-from': colorFrom,
          '--color-to': colorTo,
        } as React.CSSProperties
      }
      initial={{ offsetDistance: '0%' }}
      animate={{ offsetDistance: ['0%', '100%'] }}
      transition={{ repeat: Infinity, ease: 'linear', duration }}
    />
  </div>
);
*/

const CARD_ROTATIONS = [-6, 4, -4, 6, -5, 3, -3, 5];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const nextReview = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevReview = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextReview]);

  const current = testimonials[activeIndex];
  const IconComponent = current.icon;

  return (
    <section
      id="testimonials"
      className="py-16 lg:py-24 bg-linear-to-b from-slate-50 via-white to-blue-50/40 text-slate-900 relative border-b border-slate-200 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Subtle Ambient Brand Glow */}
      <div className="absolute -top-24 right-10 w-80 h-80 bg-primary-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-80 h-80 bg-primary-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14 relative pt-4">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-3 left-1/2 -translate-x-1/2 text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent opacity-70 whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
          >
            Reviews
          </span>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
                Verified Client Feedback
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              What Our <span className="text-primary-blue">Clients Say</span>
            </h2>
          </div>
        </div>

        {/* Main Animated Single-Review Showcase Card with Magic UI BorderBeam */}
        <div className="relative overflow-hidden">
       

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* LEFT: 3D Stacked Client Portrait Deck (Spectrum UI Animated Testimonials Pattern) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-64 h-72 sm:w-72 sm:h-80">
                <AnimatePresence>
                  {testimonials.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const offset = (idx - activeIndex + testimonials.length) % testimonials.length;
                    const isVisibleInStack = isActive || offset === 1 || offset === testimonials.length - 1;
                    if (!isVisibleInStack) return null;

                    const showImg = Boolean(item.image) && !imgErrorMap[item.id];

                    return (
                      <motion.div
                        key={item.id}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.9, rotate: CARD_ROTATIONS[idx] }
                        }
                        animate={{
                          opacity: isActive ? 1 : 0.65,
                          scale: isActive ? 1 : 0.93,
                          y: isActive ? 0 : 12,
                          rotate: isActive ? 0 : CARD_ROTATIONS[idx],
                          zIndex: isActive ? 30 : 20 - offset,
                        }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.9, y: -20 }
                        }
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        onClick={() => setActiveIndex(idx)}
                        className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-slate-100 cursor-pointer origin-bottom"
                      >
                        {showImg ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                            onError={() =>
                              setImgErrorMap((prev) => ({ ...prev, [item.id]: true }))
                            }
                          />
                        ) : (
                          <div
                            className={`w-full h-full bg-linear-to-br ${item.avatarBg} flex flex-col items-center justify-center text-white p-6`}
                          >
                            <span className="text-5xl font-extrabold tracking-wider mb-2">
                              {item.initials}
                            </span>
                            <span className="text-xs uppercase tracking-widest text-white/80">
                              {item.location}
                            </span>
                          </div>
                        )}

                        {/* Subtle Bottom Name Tag on Active Card */}
                        {isActive && (
                          <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 text-white">
                            <p className="text-xs font-bold uppercase tracking-wider text-primary-orange">
                              {item.projectType}
                            </p>
                            <p className="text-sm font-bold truncate">{item.name}</p>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT: Animated Single Review Content & Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between min-h-72">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -12, transition: { duration: 0.2 } }
                  }
                >
                  {/* Top Badges Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-blue text-xs font-bold">
                      <IconComponent size={14} className="text-primary-orange shrink-0" />
                      <span>{current.projectType}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-0.5" aria-label={`${current.rating} stars`}>
                        {[...Array(current.rating)].map((_, i) => (
                          <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                        <CheckCircle2 size={12} className="text-emerald-600" />
                        Verified
                      </span>
                    </div>
                  </div>

                  {/* Quote Icon */}
                  <Quote size={32} className="text-primary-orange/30 mb-3" />

                  {/* Kinetic Word-by-Word Quote */}
                  <blockquote className="text-slate-700 text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed mb-7">
                    {current.content.split(' ').map((word, idx) => (
                      <motion.span
                        key={`${current.id}-w-${idx}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, filter: 'blur(6px)', y: 4 }
                        }
                        animate={{
                          opacity: 1,
                          filter: 'blur(0px)',
                          y: 0,
                        }}
                        transition={{
                          duration: 0.25,
                          delay: shouldReduceMotion ? 0 : idx * 0.018,
                          ease: 'easeOut',
                        }}
                        className="inline-block mr-1.5"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </blockquote>

                  {/* Author Info */}
                  <div className="mb-6">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {current.name}
                    </h3>
                    <p className="text-sm font-medium text-slate-500">
                      {current.role} &bull; <span className="text-primary-blue">{current.location}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Controls: Arrows + Counter + Dots */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={prevReview}
                    aria-label="Previous review"
                    className="w-11 h-11 lg:w-10 lg:h-10 rounded-full bg-slate-100 hover:bg-primary-blue text-slate-700 hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer group"
                  >
                    <ChevronLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={nextReview}
                    aria-label="Next review"
                    className="w-11 h-11 lg:w-10 lg:h-10 rounded-full bg-primary-orange hover:bg-primary-blue text-white flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer group"
                  >
                    <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <span className="ml-2 text-xs font-mono font-bold text-slate-400">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Dots */}
                <div className="flex items-center gap-1.5">
                  {testimonials.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View review from ${item.name}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'w-7 bg-primary-orange'
                            : 'w-2 bg-slate-200 hover:bg-primary-blue/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
