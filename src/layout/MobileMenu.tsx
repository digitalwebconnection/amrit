import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, PhoneCall, ArrowUpRight } from 'lucide-react';
import type { NavLinkItem } from '../types';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLinkItem[];
  currentPath: string;
  onOpenContact: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navLinks,
  currentPath,
  onOpenContact,
}) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 lg:hidden flex justify-end">
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
          />

          {/* Right-Side Slide-In Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-[76%] max-w-xs h-full bg-linear-to-b from-primary-blue via-[#1b3282] to-[#12225E] text-white shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            {/* Top-Left Circular Close Button + Nav List */}
            <div className="p-6 pt-5">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
                className="w-11 h-11 rounded-full border-2 border-white/85 text-white hover:bg-primary-orange hover:border-primary-orange flex items-center justify-center transition-colors cursor-pointer mb-6"
              >
                <X size={18} strokeWidth={2.5} />
              </button>

              <nav aria-label="Mobile Primary">
                <ul className="flex flex-col">
                  {navLinks.map((link, idx) => {
                    const isCurrent =
                      link.href === '/'
                        ? currentPath === '/'
                        : currentPath === link.href ||
                          (link.href === '/shop' && currentPath.startsWith('/product/')) ||
                          (link.href === '/news' && currentPath.startsWith('/category/'));

                    return (
                      <motion.li
                        key={link.name}
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border-b border-white/15"
                      >
                        <Link
                          to={link.href}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={onClose}
                          className={`block py-3.5 px-2 text-base font-medium transition-all ${
                            isCurrent
                              ? 'text-primary-orange font-semibold pl-3'
                              : 'text-white/95 hover:text-primary-orange hover:pl-3'
                          }`}
                        >
                          {link.name}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Bottom Contact & Quote Action */}
            <div className="p-6 pt-4 border-t border-white/10 space-y-3">
              <a
                href="tel:+919700705020"
                className="flex items-center gap-2.5 min-h-[44px] text-sm font-semibold text-blue-100 hover:text-primary-orange transition-colors"
              >
                <PhoneCall size={16} className="text-primary-orange shrink-0" />
                <span>+91 97007 05020</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="uiverse-hover-fill uiverse-hover-fill-blue w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-primary-orange text-white py-3 rounded-md text-sm font-bold shadow-md cursor-pointer"
              >
                <span>Get A Quote</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
