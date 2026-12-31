import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';
import logo from '../assets/logo.webp';
import { isValidEmail, submitJsonForm } from '../utils/formApi';

interface FooterProps {
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitJsonForm('/api/quote', {
        type: 'newsletter',
        email: email.trim(),
        website: honeypot,
        startedAt: startedAtRef.current,
      });
      toast.success('Thank you for subscribing to our newsletter!');
      setEmail('');
      setHoneypot('');
      startedAtRef.current = Date.now();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Subscription failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="relative bg-linear-to-br from-[#16286b] via-primary-blue to-[#0f1d52] text-white mt-12 selection:bg-primary-orange selection:text-white overflow-x-clip">
      {/* Top Brand Accent Stripe */}
      <div className="h-1 w-full bg-linear-to-r from-primary-blue via-primary-orange to-primary-blue" />

      {/* Subtle Background Engineering Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-primary-orange/15 blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 pb-12 pt-8 lg:pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Column 1: Floating White Brand Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:-mt-8 bg-white text-slate-700 rounded-lg border-t-4 border-primary-orange shadow-[0_20px_50px_-10px_rgba(0,0,0,0.35)] p-7 sm:p-8 text-center"
          >
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-block mb-3"
            >
              <img src={logo} alt="Amrit Electricals Logo" width={200} height={56} className="h-14 w-auto object-contain mx-auto" />
            </Link>

            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary-blue border border-blue-100 text-[11px] font-bold uppercase tracking-wider">
                Authorized Adani &amp; Polycab Partner
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              Amrit Electricals is a one stop solution for all product requirements across Solar Rooftop &amp; Electrical Projects.
            </p>

            {onOpenContact ? (
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 bg-primary-blue hover:bg-primary-orange text-white text-xs sm:text-sm font-bold rounded-xs shadow-sm transition-colors cursor-pointer mb-6"
              >
                <span>Get In Touch</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 bg-primary-blue hover:bg-primary-orange text-white text-xs sm:text-sm font-bold rounded-xs shadow-sm transition-colors mb-6"
              >
                <span>Get In Touch</span>
                <ArrowRight size={15} />
              </Link>
            )}

            <div className="flex items-center justify-center gap-3">
              {[
                {
                  name: 'Facebook',
                  href: 'https://facebook.com',
                  svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
                },
                {
                  name: 'Instagram',
                  href: 'https://instagram.com',
                  svg: (
                    <>
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </>
                  ),
                },
                {
                  name: 'LinkedIn',
                  href: 'https://linkedin.com',
                  svg: (
                    <>
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-primary-orange text-primary-blue hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Pages + Collapsible Cities We Serve */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 lg:pt-12"
          >
            <div className="mb-5">
              <h3 className="text-lg font-extrabold text-white">Pages</h3>
              <span className="block w-8 h-0.5 bg-primary-orange mt-1.5 rounded-full" />
            </div>
            <ul className="space-y-3 text-sm text-blue-100 font-medium">
              <li>
                <Link to="/" className="hover:text-primary-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-primary-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-primary-orange transition-colors">
                  Products
                </Link>
              </li>
             
              <li className="flex items-center gap-5">
                <Link to="/gallery" className="hover:text-primary-orange transition-colors">
                  Gallery
                </Link>
               
              </li>
              <li>
                <Link to="/career" className="hover:text-primary-orange transition-colors">
                  Career
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-orange transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                 <Link to="/news" className="hover:text-primary-orange transition-colors">
                  Blogs
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Newsletter */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:pt-12"
          >
            <div className="mb-5">
              <h3 className="text-lg font-extrabold text-white">Newsletter</h3>
              <span className="block w-8 h-0.5 bg-primary-orange mt-1.5 rounded-full" />
            </div>
            <div className="mb-2 text-blue-100">
              Enter Your Email
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <input
                type="email"
                name="newsletter_email"
                autoComplete="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 text-sm rounded-xs focus:outline-none focus:ring-2 focus:ring-primary-orange"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-orange hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Subscribing...' : 'Subscribe Now'}</span>
                <Send size={14} />
              </button>
            </form>
            <p className="text-xs text-blue-100/90 mt-2.5">*** We never spam</p>
          </motion.div>

          {/* Column 4: Get In Touch */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:pt-12"
          >
            <div className="mb-5">
              <h3 className="text-lg font-extrabold text-white">Get In Touch</h3>
              <span className="block w-8 h-0.5 bg-primary-orange mt-1.5 rounded-full" />
            </div>
            <div className="space-y-5">
              <a href="tel:+919700705020" className="flex items-start gap-3.5 group">
                <span className="w-10 h-10 rounded-full bg-primary-orange text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-xs text-blue-100">Phone Number</p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-primary-orange transition-colors">
                    +91 97007 05020
                  </p>
                </div>
              </a>

              <a href="mailto:info@amritelectricals.com" className="flex items-start gap-3.5 group">
                <span className="w-10 h-10 rounded-full bg-primary-orange text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs text-blue-100">Email Address</p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-primary-orange transition-colors break-all">
                    info@amritelectricals.com
                  </p>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=Amrit+Electricals+PG+Road+Secunderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-primary-orange text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs text-blue-100">Regd. Office &amp; Depot</p>
                  <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed group-hover:text-primary-orange transition-colors">
                    Ground Floor, Mecleodguda, Backside Mamta Sweets, No 1, H, 8-107, PG Road, beside Marwadi School, Secunderabad, Telangana 500003
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#0f1d52]/90 border-t border-white/10 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-blue-100 font-medium">
          <p>&copy; {currentYear} Amrit Electricals. All rights reserved.</p>

          <div className="flex items-center gap-1.5">
            <span>&lt;/&gt; Digital Partner</span>
            <a
              href="https://digitalwebconnection.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-orange hover:text-white transition-colors font-semibold"
            >
              Digital Web Connection
            </a>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/terms" className="hover:text-primary-orange transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-primary-orange transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
