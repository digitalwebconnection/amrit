import React from 'react';
import SEO from '../../components/SEO';
import NotFoundMessage from './sections/NotFoundMessage';

export const NotFound: React.FC = () => {
  return (
    <main>
      <SEO
        title="404 - Page Not Found | Amrit Electricals"
        description="The requested page could not be found on Amrit Electricals. Return to our homepage or browse our solar EPC and BOS product catalog."
        noindex
      />
      <NotFoundMessage />
    </main>
  );
};

export default NotFound;
