import React from 'react';
import SEO from '../../components/SEO';
import HeroSlider from './sections/HeroSlider';
import CompanyOverview from './sections/CompanyOverview';
import Offerings from './sections/Offerings';
import Partners from './sections/Partners';
import VideoSection from './sections/VideoSection';
import LatestBlogs from './sections/LatestBlogs';
import Testimonials from './sections/Testimonials';
import FAQSection from '../../components/FAQSection';

interface HomeProps {
  onOpenContact: (productName?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenContact }) => {
  return (
    <main>
      <SEO
        title="Amrit Electricals | Solar EPC & BOS Supply Secunderabad"
        description="Authorized Adani Solar, Polycab & Secure Meters partner in Secunderabad. Commercial rooftop solar EPC, 1-Box Solar KITs & BOS supply with 25-year warranty."
        includeFaq
      />
      <h1 className="sr-only">
        Amrit Electricals — Tier-1 Solar EPC &amp; BOS Distributor in Secunderabad, Telangana
      </h1>
      <HeroSlider onOpenContact={() => onOpenContact()} />
      <CompanyOverview onOpenContact={() => onOpenContact()} />
      <Offerings onOpenContact={() => onOpenContact()} />
      <Partners />
      <VideoSection />
      <Testimonials />
      <LatestBlogs />
      <FAQSection onOpenContact={() => onOpenContact()} />
    </main>
  );
};

export default Home;
