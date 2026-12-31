import React from 'react';
import type { ProductSpec } from '../../../types';

interface SpecTableProps {
  specs: ProductSpec[];
}

export const SpecTable: React.FC<SpecTableProps> = ({ specs }) => {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-3">Product Specification</h2>
      <div
        role="region"
        aria-label="Product specification table"
        tabIndex={0}
        className="border border-slate-200 rounded-lg overflow-x-auto"
      >
        <table className="w-full text-xs sm:text-sm border-collapse">
          <tbody>
            {specs.map((spec, idx) => (
              <tr key={spec.label} className={idx % 2 === 0 ? 'bg-slate-50/80' : 'bg-white'}>
                <td className="px-4 py-2.5 font-semibold text-slate-700 border-b border-r border-slate-200 w-2/5">
                  {spec.label}
                </td>
                <td className="px-4 py-2.5 text-slate-600 border-b border-slate-200">
                  {spec.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SpecTable;
