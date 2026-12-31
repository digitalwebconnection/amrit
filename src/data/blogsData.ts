export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const blogCategories: Record<string, string> = {
  'solar-energy': 'Solar Energy',
  'adani-solar': 'Adani Solar',
  'solar-technology': 'Solar Technology',
};

export const blogsData: BlogPost[] = [
  {
    slug: 'how-solar-power-can-cut-your-electricity-bills-by-up-to-80-percent',
    title: 'How Solar Power Can Cut Your Electricity Bills by Up to 80%',
    category: 'Solar Energy',
    categorySlug: 'solar-energy',
    date: 'November 13, 2025',
    author: 'Amrit Electricals',
    readTime: '4 min read',
    image: '/images/blogs/blog_1.webp',
    excerpt:
      'With electricity tariffs rising across India, explore how high-efficiency rooftop solar systems drastically reduce operational power costs.',
    content: [
      'Commercial and residential electricity tariffs in India continue to climb every year, putting sustained pressure on household budgets and industrial operating margins. Installing a properly sized grid-tied rooftop solar system allows you to generate clean daytime power right where it is consumed.',
      'With DISCOM net-metering, surplus electricity exported to the grid during peak sunshine hours is credited against your evening and night consumption. Most commercial and residential installations sized accurately to sanctioned load achieve 70% to 85% monthly bill reductions.',
      'At Amrit Electricals, we supply Tier-1 Adani Solar modules paired with high-yield Polycab string inverters and DISCOM-approved Secure DLMS net-meters, ensuring maximum generation and rapid 3 to 4 year payback.',
    ],
  },
  {
    slug: 'adani-solar-driving-indias-biggest-rooftop-energy-movement',
    title: "Adani Solar Driving India's Biggest Rooftop Energy Movement",
    category: 'Adani Solar',
    categorySlug: 'adani-solar',
    date: 'November 6, 2025',
    author: 'Amrit Electricals',
    readTime: '5 min read',
    image: '/images/blogs/blog_2.webp',
    excerpt:
      'Discover how Tier-1 TOPCon and Mono-PERC solar PV modules are transforming residential and industrial rooftops with 25-year warranties.',
    content: [
      'Adani Solar has emerged as a cornerstone of India’s domestic solar manufacturing ecosystem, delivering high-efficiency Mono-PERC and N-Type TOPCon bifacial modules engineered specifically for high ambient temperatures.',
      'For EPC contractors and business owners, choosing ALMM-listed and BIS-certified modules guarantees bankability, predictable 25-year linear power output, and full compliance with PM Surya Ghar and commercial accelerated depreciation norms.',
      'As an Authorized Channel Partner, Amrit Electricals maintains ready ex-stock inventory of Adani Elan Shine and Eternal Shine modules for immediate pallet and turnkey kit dispatch.',
    ],
  },
  {
    slug: 'how-off-grid-on-grid-and-hybrid-solar-systems-work',
    title: 'How Off-Grid, On-Grid & Hybrid Solar Systems Work',
    category: 'Solar Technology',
    categorySlug: 'solar-technology',
    date: 'October 16, 2025',
    author: 'Amrit Electricals',
    readTime: '6 min read',
    image: '/images/blogs/blog_3.webp',
    excerpt:
      'A complete guide for system integrators and homeowners on choosing between on-grid net metering, off-grid kits, and hybrid energy storage.',
    content: [
      'Choosing the right solar architecture depends on grid availability, daytime load profile, and backup requirements. On-grid systems connect directly to the utility grid via a bidirectional net-meter, offering the fastest ROI without battery maintenance.',
      'Off-grid solar systems store energy in tubular or lithium battery banks, making them indispensable for remote farms, telecom sites, and regions experiencing frequent grid outages.',
      'Hybrid solar systems combine both worlds—exporting surplus energy via net-metering while keeping critical loads backed up during power cuts. Amrit Electricals offers pre-engineered 1 kW to 25 kW Solar KITs across all three configurations.',
    ],
  },
  {
    slug: 'importance-of-citel-spd-and-chemical-earthing-in-solar-plants',
    title: 'Why CITEL SPDs & Chemical Earthing Are Essential for Solar Safety',
    category: 'Solar Technology',
    categorySlug: 'solar-technology',
    date: 'October 4, 2025',
    author: 'Amrit Electricals',
    readTime: '4 min read',
    image: '/images/services/bos_protection.webp',
    excerpt:
      'Protect expensive solar inverters and PV arrays from lightning strikes and grid surges using certified Type 1+2 SPDs and low-resistance earthing.',
    content: [
      'Rooftop solar arrays sit at the highest point of a building, making them naturally exposed to atmospheric lightning and switching surges. Without proper DC and AC Surge Protection Devices (SPDs), a single surge event can permanently damage inverter MPPT stages.',
      'Pairing CITEL Type 1+2 AC/DC SPDs inside IP65 ACDB/DCDB enclosures with maintenance-free copper-bonded chemical earthing electrodes ensures fault currents dissipate safely into the ground.',
      'Every BOS package from Amrit Electricals includes genuine CITEL SPDs, Polycab TÜV-certified DC cables, and complete earthing hardware.',
    ],
  },
];
