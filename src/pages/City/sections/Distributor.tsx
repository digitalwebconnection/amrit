import React from 'react';
import { Sun } from 'lucide-react';

export const Distributor: React.FC<{ cityName: string }> = ({ cityName }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
    <Sun size={26} className="text-primary-orange mb-3" />
    <h3 className="text-lg font-bold text-slate-900 mb-2">
      Adani Solar Panel Distributor in {cityName}
    </h3>
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
      Supplying Tier-1 Adani Elan Shine &amp; Eternal Shine Mono PERC / TOPCon modules with 25-year linear output warranty across {cityName}.
    </p>
  </div>
);

export default Distributor;
