import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import type { CityFAQ } from '../../../types';

interface CityFaqProps {
  cityName: string;
  faqs: CityFAQ[];
}

export const CityFaq: React.FC<CityFaqProps> = ({ cityName, faqs }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions — <span className="text-primary-blue">{cityName}</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 bg-slate-50 hover:bg-blue-50/50 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-primary-orange shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-primary-blue shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CityFaq;
