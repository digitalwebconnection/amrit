import React, { useState, useEffect } from 'react';

interface ProductGalleryProps {
  title: string;
  images: string[];
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ title, images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  return (
    <div>
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
        <img
          src={images[activeIndex] || images[0]}
          alt={title}
          className="w-full h-64 sm:h-72 object-contain lg:object-fill block"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 mt-3">
          {images.map((imgSrc, idx) => (
            <button
              key={`${imgSrc}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`w-16 h-16 rounded-lg border overflow-hidden bg-white cursor-pointer ${
                idx === activeIndex
                  ? 'border-primary-orange ring-2 ring-primary-orange/25'
                  : 'border-slate-200'
              }`}
            >
              <img src={imgSrc} alt={`${title} view ${idx + 1}`} className="w-full h-full object-cover block" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
