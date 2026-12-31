import React from 'react';
import { Zap } from 'lucide-react';

export const Dealer: React.FC<{ cityName: string }> = ({ cityName }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
    <Zap size={26} className="text-primary-blue mb-3" />
    <h3 className="text-lg font-bold text-slate-900 mb-2">
      Polycab Inverter Dealer in {cityName}
    </h3>
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
      Authorized supply of Polycab 1–110 kW On-Grid &amp; Hybrid string inverters with 98.8% MPPT efficiency in {cityName}.
    </p>
  </div>
);

export default Dealer;
