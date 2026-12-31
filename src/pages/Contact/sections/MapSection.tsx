import React from 'react';

export const MapSection: React.FC = () => {
  return (
    <section className="w-full bg-slate-200 border-t border-slate-200">
      <iframe
        title="Amrit Electricals Secunderabad Location"
        src="https://www.google.com/maps?q=Amrit+Electricals+PG+Road+Secunderabad&output=embed"
        className="w-full h-80 sm:h-96 border-0 block"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
};

export default MapSection;
