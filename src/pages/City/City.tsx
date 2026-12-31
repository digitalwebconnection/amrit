import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/SEO';
import WhyUs from '../../components/WhyUs';
import Stats from '../../components/Stats';
import Leadership from '../../components/Leadership';
import NotFound from '../NotFound/NotFound';
import { citiesData } from '../../data/cities';
import CityHero from './sections/CityHero';
import CityProducts from './sections/CityProducts';
import CityVideo from './sections/CityVideo';
import Distributor from './sections/Distributor';
import Dealer from './sections/Dealer';
import AcdbDcdb from './sections/AcdbDcdb';
import CityFaq from './sections/CityFaq';

interface CityProps {
  citySlug?: string;
  onOpenContact?: (productName?: string) => void;
}

export const City: React.FC<CityProps> = ({ citySlug, onOpenContact }) => {
  const { city } = useParams<{ city: string }>();
  const resolvedSlug = citySlug ?? city;
  const cityInfo = citiesData.find((c) => c.slug === resolvedSlug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resolvedSlug]);

  if (!cityInfo) return <NotFound />;

  const citySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: `Amrit Electricals - ${cityInfo.name}`,
        telephone: '+91-97007-05020',
        email: 'info@amritelectricals.com',
        areaServed: cityInfo.name,
      },
      {
        '@type': 'FAQPage',
        mainEntity: cityInfo.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="bg-white min-h-screen">
      <SEO title={cityInfo.title} description={cityInfo.metaDescription} schema={citySchema} />
      <CityHero city={cityInfo} />
      <CityProducts city={cityInfo} onOpenContact={onOpenContact} />
      <CityVideo cityName={cityInfo.name} />
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Distributor cityName={cityInfo.name} />
          <Dealer cityName={cityInfo.name} />
          <AcdbDcdb cityName={cityInfo.name} />
        </div>
      </section>
      <WhyUs />
      <Stats />
      <Leadership />
      <CityFaq cityName={cityInfo.name} faqs={cityInfo.faqs} />
    </main>
  );
};

export default City;
