import React from 'react';
import { X } from 'lucide-react';
import type { GalleryItem } from '../../../types';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-20 w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-black/60 hover:bg-primary-orange text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <X size={20} />
        </button>

        {item.type === 'video' ? (
          <video
            src={item.src}
            controls
            autoPlay
            className="block max-w-full max-h-[85vh] rounded-2xl bg-black"
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            className="block max-w-full max-h-[85vh] object-contain rounded-2xl"
          />
        )}
      </div>
    </div>
  );
};

export default Lightbox;
