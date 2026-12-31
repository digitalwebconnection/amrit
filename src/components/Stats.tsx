import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sun, BatteryCharging, PackageOpen, Gauge } from 'lucide-react';

const statsData = [
  { label: 'Solar Panels Supplied', target: 90, suffix: 'MW+', icon: Sun },
  { label: 'Solar Inverters Supplied', target: 75, suffix: 'MW+', icon: BatteryCharging },
  { label: 'Turnkey Solar Kits', target: 2500, suffix: '+', icon: PackageOpen },
  { label: 'DLMS Energy Meters', target: 15000, suffix: '+', icon: Gauge },
];

export const Stats: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();
  const [counts, setCounts] = useState<number[]>(statsData.map(() => 0));

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setCounts(statsData.map((s) => s.target));
      return;
    }

    const duration = 1600;
    let startTime: number | null = null;
    let frameId: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for smooth deceleration at target
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(statsData.map((stat) => Math.round(stat.target * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion]);

  return (
    <section className="py-12 lg:py-10 bg-white">
      <div className=" px-4 sm:px-6 lg:px-4 ">
        <div
          ref={ref}
          className="relative rounded-xl overflow-hidden shadow-xl min-h-80 lg:h-80 border border-blue-900/20"
        >
          {/* Solar Field Background Image */}
          <img
            src="/images/stats_solar_bg.webp"
            alt="Amrit Electricals Solar Supply Milestones"
            loading="lazy"
            width={1920}
            height={640}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Subtle Brand Overlay for High Text Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-[#000000]/40 via-[#000000]/55 to-[#000000]/40"
          />

          {/* 4 Animated Stat Columns */}
          <div className="relative z-10 py-12 sm:py-16 px-6 sm:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {statsData.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={isInView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center"
                >
                  <Icon
                    size={36}
                    strokeWidth={1.8}
                    className="text-white drop-shadow-sm mb-3"
                  />
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight drop-shadow-sm mb-1.5 tabular-nums">
                    {counts[idx].toLocaleString()}
                    {stat.suffix}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-blue-50 tracking-wide drop-shadow-xs">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
