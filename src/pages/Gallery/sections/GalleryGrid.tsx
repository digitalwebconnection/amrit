import React from 'react';
import { Play, ZoomIn } from 'lucide-react';
import type { GalleryItem } from '../../../types';

interface GalleryGridProps {
  items: GalleryItem[];
  onOpen: (item: GalleryItem) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ items, onOpen }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpen(item)}
          aria-label={item.title}
          className="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.16)] hover:shadow-[0_20px_40px_-8px_rgba(32,58,150,0.28)] transition-all cursor-pointer h-64 w-full"
        >
          <img
            src={item.type === 'video' ? item.poster || '/images/commercial_solar_rooftop.webp' : item.src}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-primary-orange text-white flex items-center justify-center shadow-lg">
              {item.type === 'video' ? <Play size={20} /> : <ZoomIn size={20} />}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default GalleryGrid;
