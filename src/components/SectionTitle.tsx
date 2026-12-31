import React from 'react';

interface SectionTitleProps {
  watermark?: string;
  eyebrow?: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  watermark,
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  align = 'center',
}) => {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} mb-10 relative pt-4`}>
      {watermark && (
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -top-3 ${
            isCentered ? 'left-1/2 -translate-x-1/2' : 'left-0'
          } text-6xl sm:text-7xl font-extrabold tracking-tight text-transparent opacity-70 whitespace-nowrap`}
          style={{ WebkitTextStroke: '1.5px #e2e8f0' }}
        >
          {watermark}
        </span>
      )}
      <div className="relative z-10">
        {eyebrow && (
          <div className={`inline-flex items-center gap-2.5 mb-2 ${isCentered ? 'justify-center' : ''}`}>
            <span className="w-8 h-0.5 bg-primary-orange rounded-full" />
            <span className="text-xs sm:text-sm font-bold text-primary-orange tracking-wide">
              {eyebrow}
            </span>
          </div>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          {titlePrefix} <span className="text-primary-blue">{titleHighlight}</span>
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionTitle;
