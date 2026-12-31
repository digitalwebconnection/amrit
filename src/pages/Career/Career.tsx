import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import CareerIntro from './sections/CareerIntro';
import ApplicationForm from './sections/ApplicationForm';

export const Career: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="bg-white min-h-screen">
      <SEO
        title="Careers at Amrit Electricals | Solar Engineering Jobs"
        description="Join Amrit Electricals in Secunderabad — hiring solar design engineers, B2B sales executives, and electrical technicians for Telangana solar EPC projects."
      />
      <PageBanner
        title="Careers at Amrit Electricals"
        badge="Join Our Team"
        subtitle="Build India's clean energy infrastructure with our engineering and wholesale sales teams."
        breadcrumbs={[{ label: 'Career' }]}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <CareerIntro />
        </div>
        <div className="lg:col-span-6">
          <ApplicationForm />
        </div>
      </div>
    </main>
  );
};

export default Career;
