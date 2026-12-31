import React from 'react';
import PageBanner from '../../../components/PageBanner';
import type { CityInfo } from '../../../types';

export const CityHero: React.FC<{ city: CityInfo }> = ({ city }) => {
  return (
    <PageBanner
      title={`Adani Solar Partner in ${city.name}`}
      badge={`Serving ${city.name}, ${city.state}`}
      subtitle={city.heroSubtitle}
      breadcrumbs={[{ label: `Solar Partner in ${city.name}` }]}
    />
  );
};

export default CityHero;
