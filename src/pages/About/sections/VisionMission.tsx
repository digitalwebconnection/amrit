import React from 'react';
import { Eye, Target, Compass } from 'lucide-react';

const pillars = [
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To accelerate India’s clean energy transition by making Tier-1 solar equipment and reliable electrical BOS accessible to every rooftop.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    text: 'Deliver genuine OEM solar products at transparent wholesale pricing with unmatched engineering guidance and on-time logistics.',
  },
  {
    icon: Compass,
    title: 'Our Aim',
    text: 'Empower EPC installers, industries, and homeowners with zero-defect solar kits that maximize energy yield for 25+ years.',
  },
];

export const VisionMission: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-7">
        {pillars.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-2xl p-7 bg-blue-50/50 border border-blue-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary-blue text-white flex items-center justify-center mb-4">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{card.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{card.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default VisionMission;
