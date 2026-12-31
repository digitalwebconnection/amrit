import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const AcdbDcdb: React.FC<{ cityName: string }> = ({ cityName }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
    <ShieldCheck size={26} className="text-primary-orange mb-3" />
    <h3 className="text-lg font-bold text-slate-900 mb-2">
      ACDB, DCDB &amp; BOS in {cityName}
    </h3>
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
      Pre-wired IP65 ACDB/DCDB panels, CITEL Type 1+2 SPDs, Secure DLMS meters &amp; Polycab DC cables ready for dispatch to {cityName}.
    </p>
  </div>
);

export default AcdbDcdb;
