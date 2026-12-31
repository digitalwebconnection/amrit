import React, { useState, useRef } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'react-toastify';
import { productsData } from '../data/products';
import { isValidEmail, isValidPhone, submitJsonForm } from '../utils/formApi';

interface EnquiryFormProps {
  defaultCity?: string;
  title?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultCity = '',
  title = 'Send an Enquiry',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: defaultCity,
    product: productsData[0].name,
    quantity: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef<number>(Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim()) {
      toast.error('Please enter your name or company.');
      return;
    }
    if (!isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(formData.phone)) {
      toast.error('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!formData.city.trim()) {
      toast.error('Please enter your city.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitJsonForm('/api/quote', {
        type: 'enquiry',
        ...formData,
        website: honeypot,
        startedAt: startedAtRef.current,
      });
      toast.success('Enquiry received! Our sales & engineering desk will reach out shortly.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        city: defaultCity,
        product: productsData[0].name,
        quantity: '',
        message: '',
      });
      setHoneypot('');
      startedAtRef.current = Date.now();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit enquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
        {title}
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 mb-6">
        Share your required product, city, and quantity for a fast wholesale quotation.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Full Name / Company *"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Email Address *"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Phone Number *"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="City *"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          >
            {productsData.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            placeholder="Quantity / kW Rating"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
          />
        </div>

        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Project requirements or delivery details..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-blue focus:bg-white"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="uiverse-hover-fill uiverse-hover-fill-blue inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary-orange text-white font-bold text-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Send size={15} />
          <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
        </button>
      </form>
    </div>
  );
};

export default EnquiryForm;
