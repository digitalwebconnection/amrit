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
    <div className="bg-white rounded-sm shadow-lg shadow-black border border-slate-300 p-6 sm:p-9">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
        {title}
      </h2>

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
          <div>
            <label htmlFor="enquiry-name" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Your Name
            </label>
            <input
              id="enquiry-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter Name"
              className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
            />
          </div>
          <div>
            <label htmlFor="enquiry-email" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Your Email Address
            </label>
            <input
              id="enquiry-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter Mail Address"
              className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-phone" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Your Phone Number
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter Phone Number"
              className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
            />
          </div>
          <div>
            <label htmlFor="enquiry-city" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Your Location - City
            </label>
            <input
              id="enquiry-city"
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="Enter Location - City"
              className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-product" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Select Product?
            </label>
            <select
              id="enquiry-product"
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
              className="w-full rounded-xs border border-slate-200 bg-white px-4 py-3 text-base lg:text-sm text-slate-700 focus:outline-none focus:border-primary-blue"
            >
              {productsData.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="enquiry-quantity" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
              Enter Quantity
            </label>
            <input
              id="enquiry-quantity"
              type="text"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              placeholder="Enter Quantity"
              className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-message" className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
            Message Details
          </label>
          <input
            id="enquiry-message"
            type="text"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Enter Message"
            className="w-full rounded-xs bg-slate-100/90 px-4 py-3 text-base lg:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/25 focus:bg-white transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="uiverse-hover-fill uiverse-hover-fill-orange w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xs bg-primary-blue text-white font-bold text-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          <Send size={15} />
          <span>{isSubmitting ? 'Submitting...' : 'Submit Message'}</span>
        </button>
      </form>
    </div>
  );
};

export default EnquiryForm;
