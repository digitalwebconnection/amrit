import React from 'react';

interface LegalContentProps {
  title: string;
  children: React.ReactNode;
}

export const LegalContent: React.FC<LegalContentProps> = ({ title, children }) => {
  return (
    <div className="py-12 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <h1 className="text-3xl md:text-5xl font-serif font-black text-gray-900 mb-8">{title}</h1>
        <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default LegalContent;
