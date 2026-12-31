import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import LegalContent from './sections/LegalContent';

export const Privacy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Privacy Policy | Amrit Electricals"
        description="Learn how Amrit Electricals protects your personal information, enquiry details, and client privacy across our Secunderabad solar EPC and BOS services."
      />
      <LegalContent title="Privacy Policy">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mt-8 mb-4">1. Introduction</h2>
        <p>
          Welcome to Amrit Electricals. We respect your privacy and are committed to protecting your personal data when you visit our website or submit an enquiry.
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Data We Collect</h2>
        <p>
          We collect identity and contact data (name, phone number, email address, city, and project requirements) solely to respond to your quotations and service requests.
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Contact Us</h2>
        <p>If you have any questions about this privacy policy, please contact info@amritelectricals.com.</p>
      </LegalContent>
    </>
  );
};

export default Privacy;
