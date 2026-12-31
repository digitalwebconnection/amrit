import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundMessage: React.FC = () => {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="text-center max-w-lg">
        <p className="text-6xl font-extrabold text-primary-blue mb-3">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Page Not Found</h1>
        <p className="text-sm sm:text-base text-slate-600 mb-6">
          The page you are looking for might have been moved or does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-orange hover:bg-primary-blue text-white font-bold text-sm transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFoundMessage;
