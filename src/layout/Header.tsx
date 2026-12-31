import React, { useState, useEffect } from 'react';
import { Menu, Map, Clock, Mail, PhoneCall, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.webp';
import TopBar from './TopBar';
import MobileMenu from './MobileMenu';
import type { NavLinkItem } from '../types';

interface HeaderProps {
  onOpenContact: () => void;
}

const navLinks: NavLinkItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Products', href: '/shop' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Career', href: '/career' },
  { name: 'Blogs', href: '/news' },
  { name: 'Contact', href: '/contact' },
];

const DesktopNav: React.FC<{ currentPath: string; variant?: 'bar' | 'sticky' }> = ({
  currentPath,
  variant = 'bar',
}) => {
  const isBar = variant === 'bar';

  return (
    <nav aria-label="Primary" className="hidden lg:flex items-center">
      <ul className="flex items-center gap-1 xl:gap-1.5">
        {navLinks.map((link) => {
          const isCurrent =
            link.href === '/'
              ? currentPath === '/'
              : currentPath === link.href ||
                (link.href === '/shop' && currentPath.startsWith('/product/')) ||
                (link.href === '/news' && currentPath.startsWith('/category/'));

          const classes = isBar
            ? `px-3.5 py-2 text-sm font-semibold rounded-md transition-all cursor-pointer relative ${
                isCurrent ? 'text-white bg-white/12' : 'text-blue-50 hover:text-white hover:bg-white/8'
              }`
            : `px-3 py-1.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                isCurrent
                  ? 'text-primary-orange bg-orange-50'
                  : 'text-slate-800 hover:text-primary-orange hover:bg-slate-100'
              }`;

          return (
            <li key={link.name}>
              <Link to={link.href} aria-current={isCurrent ? 'page' : undefined} className={classes}>
                {link.name}
                {isBar && isCurrent && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary-orange rounded-full" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 180);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;

    const match = navLinks.find((link) => link.name.toLowerCase().includes(q));
    if (match) {
      navigate(match.href);
    } else {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    }
    setSearchQuery('');
  };

  return (
    <>
      <header className="w-full relative z-40 bg-white">
        <div className="h-1 w-full bg-linear-to-r from-primary-blue via-primary-orange to-primary-blue" />

        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
        />

        {/* Middle Brand & Info Bar */}
        <div className="w-full bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="amrit-header-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#203A96" strokeWidth="1" />
                  <circle cx="36" cy="0" r="1.5" fill="#F18223" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#amrit-header-grid)" />
            </svg>
          </div>

          <div className="container mx-auto px-4 md:px-6 flex justify-between items-center py-3.5 lg:py-4 gap-4 relative z-10">
            <Link to="/" className="flex items-center shrink-0">
              <img src={logo} alt="Amrit Electricals Logo" width={200} height={56} className="h-9 sm:h-11 lg:h-14 w-auto object-contain" />
            </Link>

            <div className="hidden lg:flex items-center gap-5 xl:gap-7">
              <a
                href="https://maps.google.com/?q=Amrit+Electricals+PG+Road+Secunderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue group-hover:bg-primary-orange group-hover:text-white group-hover:border-primary-orange transition-all shrink-0">
                  <Map size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Visit Our Location</p>
                  <p className="text-xs xl:text-sm font-semibold text-slate-800 group-hover:text-primary-orange transition-colors">
                    PG Road, Secunderabad, TS
                  </p>
                </div>
              </a>

              <div className="h-8 w-px bg-slate-200" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue shrink-0">
                  <Clock size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Opening Hours</p>
                  <p className="text-xs xl:text-sm font-semibold text-slate-800">Mon-Sat 9:30am-7pm</p>
                </div>
              </div>

              <div className="h-8 w-px bg-slate-200" aria-hidden="true" />

              <a href="mailto:info@amritelectricals.com" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue group-hover:bg-primary-orange group-hover:text-white group-hover:border-primary-orange transition-all shrink-0">
                  <Mail size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Send Us Mail</p>
                  <p className="text-xs xl:text-sm font-semibold text-slate-800 group-hover:text-primary-orange transition-colors">
                    info@amritelectricals.com
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="uiverse-hover-fill uiverse-hover-fill-blue inline-flex items-center justify-center gap-1.5 font-semibold bg-primary-orange text-white rounded-lg px-6 py-3 text-sm shadow-md shadow-primary-orange/20 hover:shadow-primary-blue/20 shrink-0 ml-1 transition-shadow cursor-pointer"
              >
                <span>Get A Quote</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
              <button
                type="button"
                onClick={onOpenContact}
                className="bg-primary-orange text-white px-3.5 sm:px-4 py-2 min-h-[44px] text-sm rounded-md font-bold cursor-pointer"
              >
                Quote
              </button>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="text-gray-900 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center bg-gray-50 rounded-md cursor-pointer"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="w-full bg-linear-to-r from-[#172b73] via-primary-blue to-[#1c3488] text-white hidden lg:block border-t-2 border-primary-orange shadow-md">
          <div className="container mx-auto px-4 md:px-6 flex justify-between items-center py-2">
            <DesktopNav currentPath={location.pathname} variant="bar" />

            <a
              href="tel:+919700705020"
              className="flex items-center gap-3 bg-white/10 hover:bg-primary-orange border border-white/15 hover:border-primary-orange rounded-lg px-3.5 py-1.5 text-white transition-all shrink-0 group"
            >
              <span className="w-8 h-8 rounded-md bg-primary-orange group-hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                <PhoneCall size={16} strokeWidth={2} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-100 group-hover:text-white/90">
                  Phone Number
                </p>
                <p className="text-sm xl:text-base font-bold tracking-wide">+91 97007 05020</p>
              </div>
            </a>
          </div>
        </div>
      </header>

      {isScrolled && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200 px-4 md:px-8 py-2.5 flex justify-between items-center transition-all duration-200">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Amrit Electricals Logo" className="h-9 sm:h-10 w-auto" />
          </Link>

          <DesktopNav currentPath={location.pathname} variant="sticky" />

          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+919700705020"
              className="flex items-center gap-2 text-slate-800 hover:text-primary-orange transition-colors"
            >
              <PhoneCall className="w-5 h-5 text-primary-blue" />
              <span className="font-bold text-sm">+91 97007 05020</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 font-semibold bg-primary-orange hover:bg-primary-blue text-white rounded-lg px-5 py-2 text-xs shadow-sm transition-colors cursor-pointer"
            >
              <span>Get A Quote</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            <button
              type="button"
              onClick={onOpenContact}
              className="bg-primary-orange text-white px-3.5 sm:px-4 py-1.5 min-h-[44px] text-sm rounded-md font-bold shadow-xs cursor-pointer"
            >
              Quote
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="text-gray-900 p-1 min-w-[44px] min-h-[44px] flex items-center justify-center bg-gray-100 rounded-md cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      )}

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
        currentPath={location.pathname}
        onOpenContact={onOpenContact}
      />
    </>
  );
};

export default Header;
