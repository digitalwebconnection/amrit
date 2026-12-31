import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  User,
  Phone,
  Mail,
  Layers,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { toast } from 'react-toastify';
import logo from '../assets/logo.webp';
import { isValidEmail, isValidPhone, submitJsonForm } from '../utils/formApi';

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

export const ContactPopup: React.FC<ContactPopupProps> = ({ isOpen, onClose, defaultProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultProduct || 'Solar EPC (Commercial / Industrial)',
    message: ''
  });

  useEffect(() => {
    if (defaultProduct) {
      setFormData((prev) => ({ ...prev, service: defaultProduct }));
    }
  }, [defaultProduct]);

  const shouldReduceMotion = useReducedMotion();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (isOpen) {
      startedAtRef.current = Date.now();
    }
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim()) {
      toast.error('Please enter your name or company.');
      return;
    }
    if (!isValidPhone(formData.phone)) {
      toast.error('Please enter a valid 10-digit phone number.');
      return;
    }
    if (formData.email.trim() && !isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitJsonForm('/api/quote', {
        type: 'quote',
        ...formData,
        website: honeypot,
        startedAt: startedAtRef.current,
      });
      toast.success('Thank you! Our engineering team will contact you within 24 hours.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Solar EPC (Commercial / Industrial)',
        message: '',
      });
      setHoneypot('');
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] md:max-h-[90dvh] overflow-y-auto bg-white rounded-2xl shadow-[0_25px_70px_-15px_rgba(15,23,42,0.5)] border border-slate-200/80 z-10 grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left Branded Info Column */}
            <div className="md:col-span-5 bg-linear-to-br from-[#16286b] via-primary-blue to-[#0f1d52] text-white p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-primary-orange/25 blur-2xl"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center bg-white rounded-lg px-3 py-1.5 shadow-sm mb-5">
                  <img
                    src={logo}
                    alt="Amrit Electricals"
                    className="h-7 w-auto object-contain"
                  />
                </div>

                <p className="text-[11px] font-bold uppercase tracking-wider text-primary-orange mb-1.5">
                  Fast Engineering Quote
                </p>
                <h3
                  id="quote-modal-title"
                  className="text-xl sm:text-2xl font-extrabold leading-tight mb-2.5"
                >
                  Power Your Next Solar Project
                </h3>
                <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-6">
                  Get wholesale pricing on panels, inverters, net-meters, and turnkey Solar KITs.
                </p>

                <ul className="space-y-3 text-xs text-blue-50">
                  <li className="flex items-center gap-2.5">
                    <Clock size={15} className="text-primary-orange shrink-0" />
                    <span>Response within 24 business hours</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="text-primary-orange shrink-0" />
                    <span>Genuine Tier-1 OEM equipment</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="text-primary-orange shrink-0" />
                    <span>Ex-stock dispatch from Secunderabad</span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/15 hidden md:block">
                <p className="text-[11px] text-blue-200 mb-1">Need immediate assistance?</p>
                <a
                  href="tel:+919700705020"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-primary-orange transition-colors"
                >
                  <PhoneCall size={15} className="text-primary-orange" />
                  <span>+91 97007 05020</span>
                </a>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="md:col-span-7 p-6 sm:p-7 relative bg-white">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    Request a Quote
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Share your requirement and our team will reach out.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="text-slate-400 hover:text-slate-700 w-11 h-11 lg:w-8 lg:h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors cursor-pointer -mr-1 -mt-1"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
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

                {/* Name */}
                <div>
                  <label htmlFor="simple-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name / Company <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      id="simple-name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name or Company"
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base lg:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/15 transition-all"
                    />
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="simple-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="tel"
                        id="simple-phone"
                        name="phone"
                        required
                        autoComplete="tel"
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit mobile number"
                        minLength={10}
                        maxLength={10}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit number"
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base lg:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/15 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="simple-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="email"
                        id="simple-email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base lg:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/15 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Dropdown */}
                <div>
                  <label htmlFor="simple-service" className="block text-xs font-semibold text-slate-700 mb-1">
                    Interested Service / Product
                  </label>
                  <div className="relative">
                    <Layers size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      id="simple-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/15 transition-all cursor-pointer"
                    >
                      {defaultProduct && (
                        <option value={defaultProduct}>{defaultProduct}</option>
                      )}
                      <option value="Solar EPC (Commercial / Industrial)">Solar EPC (Commercial / Industrial)</option>
                      <option value="Residential Solar Rooftop">Residential Solar Rooftop</option>
                      <option value="HT/LT Substation & Transformers">HT/LT Substation &amp; Transformers (11kV–33kV)</option>
                      <option value="Dealer & Installer Bulk Supply">Bulk PV Module &amp; Inverter Supply</option>
                      <option value="Industrial Automation & SCADA">Smart SCADA &amp; Automation</option>
                      <option value="Solar O&M / Energy Audit">Solar O&amp;M &amp; Maintenance</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="simple-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Details (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
                    <textarea
                      id="simple-message"
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Brief details or required kW capacity..."
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base lg:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary-orange focus:ring-2 focus:ring-primary-orange/15 transition-all resize-none leading-normal"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[44px] py-2.5 px-4 bg-primary-orange hover:bg-primary-blue text-white font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-md shadow-primary-orange/20 hover:shadow-primary-blue/20 mt-1"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Request'}</span>
                  {!isSubmitting && <ArrowRight size={16} />}
                </button>

                {/* Privacy text */}
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-0.5">
                  <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                  <span>Your information is kept strictly confidential.</span>
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactPopup;
