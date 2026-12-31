import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { toast } from 'react-toastify';
import { isValidEmail, isValidResumeFile, submitMultipartForm } from '../../../utils/formApi';

export const ApplicationForm: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    resumeName: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim()) {
      toast.error('Please enter your name.');
      return;
    }
    if (!isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (!formData.subject.trim()) {
      toast.error('Please enter a subject.');
      return;
    }
    const fileError = isValidResumeFile(resumeFile);
    if (fileError) {
      toast.error(fileError);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('subject', formData.subject.trim());
      payload.append('resume', resumeFile!);
      payload.append('website', honeypot);
      payload.append('startedAt', String(startedAtRef.current));

      await submitMultipartForm('/api/career', payload);
      toast.success('Application submitted! Our HR & leadership team will review your resume.');
      setFormData({ name: '', email: '', subject: '', resumeName: '' });
      setResumeFile(null);
      setHoneypot('');
      startedAtRef.current = Date.now();
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white"
    >
      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-6">
        We are hiring for multiple posts in our company.
        <br />
        Fill all required details with latest resume.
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
        <div>
          <label htmlFor="career-name" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Your name :
          </label>
          <input
            id="career-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-sm bg-slate-100 border border-slate-200/80 px-4 py-3 text-base lg:text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label htmlFor="career-email" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Your email :
          </label>
          <input
            id="career-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full rounded-sm bg-slate-100 border border-slate-200/80 px-4 py-3 text-base lg:text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label htmlFor="career-subject" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Subject :
          </label>
          <input
            id="career-subject"
            type="text"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full rounded-sm bg-slate-100 border border-slate-200/80 px-4 py-3 text-base lg:text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:bg-white transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <label htmlFor="career-resume" className="text-xs font-semibold text-slate-600">
            Upload Resume :
          </label>
          <input
            ref={fileInputRef}
            id="career-resume"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setResumeFile(file);
              setFormData({ ...formData, resumeName: file?.name || '' });
            }}
            className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border file:border-slate-300 file:bg-slate-100 file:text-xs file:font-semibold file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
          />
          <span className="text-[11px] text-slate-500">PDF, DOC, DOCX (max 4 MB)</span>
          {formData.resumeName && (
            <span className="text-xs text-primary-blue font-medium">{formData.resumeName}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[44px] py-3.5 rounded-sm bg-primary-blue hover:bg-primary-orange text-white font-bold text-sm transition-colors duration-300 cursor-pointer shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </motion.div>
  );
};

export default ApplicationForm;
