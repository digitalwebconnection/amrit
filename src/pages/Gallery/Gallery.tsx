import React, { useState, useEffect } from 'react';
import SEO from '../../components/SEO';
import PageBanner from '../../components/PageBanner';
import type { GalleryItem } from '../../types';
import GalleryGrid from './sections/GalleryGrid';
import Lightbox from './sections/Lightbox';

const galleryItems: GalleryItem[] = [
  { id: 'g1', title: 'Commercial Rooftop Solar Plant', category: 'Projects', type: 'image', src: '/images/projects/project_commercial_rooftop.webp' },
  { id: 'g2', title: 'Industrial Shed Solar Array', category: 'Projects', type: 'image', src: '/images/projects/project_industrial_shed.webp' },
  { id: 'g3', title: 'Warehouse Rooftop Solar Installation', category: 'Projects', type: 'image', src: '/images/projects/project_warehouse_kit.webp' },
  { id: 'g4', title: 'Commercial Solar PV Array', category: 'Projects', type: 'image', src: '/images/commercial_solar_rooftop.webp' },
  { id: 'g5', title: 'Utility-Scale Solar PV Farm', category: 'Projects', type: 'image', src: '/images/stats_solar_bg.webp' },
  { id: 'g6', title: 'Rooftop Solar Inspection & Inverters', category: 'Projects', type: 'image', src: '/images/about_hero_banner.webp' },
  { id: 'g7', title: 'Monocrystalline Solar Array', category: 'Projects', type: 'image', src: '/images/product_hero_banner.webp' },
  { id: 'g8', title: 'Residential & Commercial Solar Rooftop', category: 'Projects', type: 'image', src: '/images/services/solar_rooftop.webp' },
];

export const Gallery: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="bg-slate-50 min-h-screen">
      <SEO
        title="Project & Product Gallery | Amrit Electricals"
        description="Explore Amrit Electricals' commercial rooftop solar installations, industrial arrays, and Tier-1 Adani Solar & Polycab project gallery in Telangana."
      />
      <PageBanner
        title="Project & Product Gallery"
        badge="Visual Showcase"
        subtitle="Commercial rooftops, Tier-1 solar equipment, and engineering installations."
        breadcrumbs={[{ label: 'Gallery' }]}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
      
        <GalleryGrid items={galleryItems} onOpen={setLightboxItem} />
      </div>
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </main>
  );
};

export default Gallery;
