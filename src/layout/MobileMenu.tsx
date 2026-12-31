import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PhoneCall, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.webp';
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
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 bg-white flex flex-col"
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-100">
            <Link to="/" className="flex items-center gap-2" onClick={onClose}>
              <img src={logo} alt="Amrit Electricals Logo" className="h-10 w-auto" />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="text-gray-500 hover:text-gray-900 p-2 bg-gray-100 rounded-full cursor-pointer"
              onClick={onClose}
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center gap-6 p-8 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                aria-current={currentPath === link.href ? 'page' : undefined}
                onClick={onClose}
                className={`text-2xl font-bold transition-colors ${
                  currentPath === link.href
                    ? 'text-primary-orange'
                    : 'text-gray-800 hover:text-primary-orange'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="p-8 bg-gray-50">
            <a
              href="tel:+919700705020"
              className="flex justify-center items-center gap-3 mb-6 text-gray-900 hover:text-primary-orange transition-colors"
            >
              <PhoneCall className="w-6 h-6 text-primary-orange" />
              <span className="font-bold text-xl">+91 97007 05020</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary-orange hover:bg-primary-blue text-white py-3.5 rounded-xl text-base font-semibold shadow-md cursor-pointer"
            >
              <span>Get A Quote</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
