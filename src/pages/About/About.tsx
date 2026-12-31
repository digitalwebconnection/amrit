import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import WhyUs from '../../components/WhyUs';
import Stats from '../../components/Stats';
import Leadership from '../../components/Leadership';
import Intro from './sections/Intro';
// import VisionMission from './sections/VisionMission';
import FeaturedProducts from './sections/FeaturedProducts';

interface AboutProps {
  onOpenContact?: (productName?: string) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenContact }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="bg-white min-h-screen">
      <SEO
        title="About Amrit Electricals | Secunderabad Solar Partner"
        description="Learn about Amrit Electricals in Secunderabad — 20+ years of electrical and solar EPC expertise, supplying Adani Solar, Polycab, Secure & 1-Box Solar KITs."
      />
      <PageBanner
        title="About Amrit Electricals"
        // badge="20+ Years of Excellence"
        // subtitle="Authorized Channel Partner for Adani Solar, Polycab & Secure Meters serving EPCs and enterprises."
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <Intro />
      <WhyUs />
      {/* <VisionMission /> */}
      <Stats />
      <Leadership />
      <FeaturedProducts onOpenContact={onOpenContact} />
    </main>
  );
};

export default About;
