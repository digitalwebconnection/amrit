import React from 'react';
import EnquiryForm from '../../../components/EnquiryForm';
import video from '../../../assets/city-promo.mp4';

export const CityVideo: React.FC<{ cityName: string }> = ({ cityName }) => {
  return (
    <section className="py-14 bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-950">
            <video
              src={video}
              poster="/images/commercial_solar_rooftop.webp"
              controls
              muted
              className="w-full h-72 sm:h-88 object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6">
          <EnquiryForm
            defaultCity={cityName}
            title={`Request Wholesale Quote in ${cityName}`}
          />
        </div>
      </div>
    </section>
  );
};

export default CityVideo;
