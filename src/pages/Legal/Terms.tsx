import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import LegalContent from './sections/LegalContent';

export const Terms: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Terms of Service | Amrit Electricals"
        description="Review the terms of service, OEM equipment warranties, and project execution guidelines provided by Amrit Electricals for solar EPC and BOS distribution."
        canonical="https://www.amritelectricals.com/terms"
      />
      <LegalContent title="Terms of Service">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mt-8 mb-4">1. Agreement to Terms</h2>
        <p>
          By accessing our website and using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Services Scope</h2>
        <p>
          Amrit Electricals provides electrical and solar equipment supply, installation, and maintenance services subject to written contracts and quotations.
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Quotations &amp; Warranties</h2>
        <p>
          Specific warranties for solar panels and electrical parts are provided by their respective manufacturers (Adani Solar, Polycab, Secure, CITEL).
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Contact Information</h2>
        <p>For any questions regarding these terms, please contact us at info@amritelectricals.com.</p>
      </LegalContent>
    </>
  );
};

export default Terms;
