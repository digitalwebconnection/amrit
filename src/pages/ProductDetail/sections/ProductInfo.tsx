import React from 'react';
import { CheckCircle2, Tag, ShieldCheck, Download } from 'lucide-react';

interface ProductInfoProps {
  title: string;
  brand: string;
  category: string;
  detailedDescription: string;
  highlights: string[];
  onDownloadDatasheet: () => void;
  onGetQuote?: () => void;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  title,
  brand,
  category,
  detailedDescription,
  highlights,
  onDownloadDatasheet,
  onGetQuote,
}) => {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <Tag size={14} className="text-primary-orange" />
            Brand: <strong className="text-primary-blue">{brand}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <ShieldCheck size={14} className="text-emerald-600" />
            {category}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onDownloadDatasheet}
            className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 px-3.5 py-1.5 rounded-md border border-slate-300 hover:border-primary-blue text-slate-700 hover:text-primary-blue font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Download size={13} />
            <span>Datasheet</span>
          </button>
          {onGetQuote && (
            <button
              type="button"
              onClick={onGetQuote}
              className="min-h-[44px] lg:min-h-0 px-4 py-1.5 rounded-md bg-primary-orange hover:bg-primary-blue text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Get Quote
            </button>
          )}
        </div>
      </div>

      <div className="mt-8">
        <div className="border-b border-slate-200 mb-5">
          <span className="inline-block px-5 py-2.5 text-sm font-bold text-primary-blue border-t-2 border-x border-slate-200 border-t-primary-orange bg-white rounded-t-md -mb-px">
            Description
          </span>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-3">
          {title} — Overview &amp; Technical Details
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
          {detailedDescription}
        </p>

        <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary-blue mb-3">
            Key Advantages
          </h3>
          <ul className="space-y-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                <CheckCircle2 size={17} className="text-primary-orange shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ProductInfo;
