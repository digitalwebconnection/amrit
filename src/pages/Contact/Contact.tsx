import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import EnquiryForm from '../../components/EnquiryForm';
import Offices from './sections/Offices';
import MapSection from './sections/MapSection';

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="bg-white min-h-screen">
      <SEO
        title="Contact Us | Amrit Electricals - Secunderabad Supply Depot"
        description="Contact Amrit Electricals at PG Road, Secunderabad for wholesale Adani Solar panels, Polycab inverters, Secure net-meters, and solar EPC enquiries."
      />
      <PageBanner
        title="Contact Us"
        badge="Get In Touch"
        subtitle="Connect with our sales, technical engineering, and dispatch desks."
        bgImage="/images/contact_hero_banner.webp"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* Section 1: Our Offices */}
      <Offices />

      {/* Section 2: Get In Touch Form + Branded Ecosystem Graphic */}
      <section className="py-16 bg-linear-to-b from-blue-50/40 via-slate-50/70 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <EnquiryForm title="Get In Touch" />
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden shadow-[0_18px_40px_-10px_rgba(32,58,150,0.22)] border border-slate-200 bg-white group">
              <img
                src="/generated/product-sets/amrit_partner_banner.webp"
                alt="Amrit Electricals Solar Ecosystem"
                loading="lazy"
                width={1200}
                height={900}
                className="w-full h-auto aspect-4/3 object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Full-Width Google Map */}
      <MapSection />
    </main>
  );
};

export default Contact;
