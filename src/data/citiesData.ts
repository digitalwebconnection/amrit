export interface CityFAQ {
  q: string;
  a: string;
}

export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  localCopy: string;
  faqs: CityFAQ[];
}

const buildCityFaqs = (cityName: string): CityFAQ[] => [
  {
    q: `Who is the authorized Adani Solar & Polycab distributor supplying in ${cityName}?`,
    a: `Amrit Electricals is an authorized channel partner supplying Tier-1 Adani Solar PV panels, Polycab grid-tie inverters, Secure DLMS net-meters, and complete BOS hardware to EPC contractors and clients in ${cityName}.`,
  },
  {
    q: `What sizes of 1-Box Solar KITs are available for delivery in ${cityName}?`,
    a: `We supply pre-engineered 1 kW to 25 kW Turnkey Solar KITs ex-stock with Adani Solar panels, Polycab inverters, pre-wired ACDB/DCDB boxes, DC cables, and earthing kits for rapid dispatch to ${cityName}.`,
  },
  {
    q: `Do you supply MSEDCL / DISCOM approved net-meters for ${cityName}?`,
    a: `Yes, we stock Secure and L&T DLMS Class 0.5S / 1.0 bidirectional net-meters, solar generation meters, and Ashmor CTs compliant with state DISCOM standards in ${cityName}.`,
  },
  {
    q: `Can EPC installers in ${cityName} get wholesale pricing on Adani panels and Polycab cables?`,
    a: `Yes, registered solar EPC companies, electrical contractors, and system integrators in ${cityName} receive direct OEM wholesale pricing and priority pallet dispatch.`,
  },
  {
    q: `Do you provide ACDB, DCDB, and CITEL SPD panels for commercial rooftops in ${cityName}?`,
    a: `Yes, we fabricate and supply IP65 Polycarbonate and GI sheet-metal ACDB/DCDB panels pre-wired with CITEL Type 1+2 AC/DC SPDs and DC MCBs.`,
  },
  {
    q: `What warranties apply to solar equipment supplied in ${cityName}?`,
    a: `All products carry direct OEM manufacturer warranties—25 years linear power output on Adani Solar modules and 7–10 years on Polycab solar inverters.`,
  },
  {
    q: `Do you assist with SLD design and system sizing for ${cityName} projects?`,
    a: `Our in-house solar engineering team supports installers in ${cityName} with string sizing, Single Line Diagrams (SLD), and BOM optimization.`,
  },
  {
    q: `How quickly can materials be dispatched to ${cityName}?`,
    a: `Most standard solar kits, inverters, cables, and meters are stocked ready for immediate dispatch with fast logistics turnaround to ${cityName}.`,
  },
];

const cityDefinitions: Array<{ slug: string; name: string; state: string; focus: string }> = [
  { slug: 'akola', name: 'Akola', state: 'Maharashtra', focus: 'agricultural, residential & commercial rooftop solar projects across Vidarbha' },
  { slug: 'amravati', name: 'Amravati', state: 'Maharashtra', focus: 'high-yield commercial, institutional & residential solar installations' },
  { slug: 'chhatrapati-sambhajinagar', name: 'Chhatrapati Sambhajinagar', state: 'Maharashtra', focus: 'industrial MIDC, manufacturing & commercial rooftop solar EPC' },
  { slug: 'maharashtra', name: 'Maharashtra', state: 'India', focus: 'statewide B2B wholesale solar equipment & turnkey BOS supply' },
  { slug: 'mira-bhayandar', name: 'Mira-Bhayandar', state: 'Maharashtra', focus: 'housing society, commercial complex & residential rooftop solar' },
  { slug: 'mumbai', name: 'Mumbai', state: 'Maharashtra', focus: 'high-rise commercial, corporate & industrial solar rooftop plants' },
  { slug: 'nagpur', name: 'Nagpur', state: 'Maharashtra', focus: 'high-irradiance commercial, warehouse & industrial solar EPC' },
  { slug: 'nashik', name: 'Nashik', state: 'Maharashtra', focus: 'industrial MIDC, agro-processing & residential rooftop solar' },
  { slug: 'navi-mumbai', name: 'Navi Mumbai', state: 'Maharashtra', focus: 'IT parks, logistics warehouses & industrial rooftop solar systems' },
  { slug: 'pune', name: 'Pune', state: 'Maharashtra', focus: 'industrial Chakan/Pimpri-Chinchwad plants & residential societies' },
  { slug: 'satara', name: 'Satara', state: 'Maharashtra', focus: 'commercial, dairy, institutional & residential solar installations' },
  { slug: 'thane', name: 'Thane', state: 'Maharashtra', focus: 'industrial estates, housing societies & commercial rooftop solar' },
  { slug: 'vasai-virar', name: 'Vasai-Virar', state: 'Maharashtra', focus: 'MSME factories, workshops & residential rooftop solar systems' },
];

export const citiesData: CityInfo[] = cityDefinitions.map((c) => ({
  slug: c.slug,
  name: c.name,
  state: c.state,
  title: `Adani Solar & Polycab Partner in ${c.name} | Amrit Electricals`,
  metaDescription: `Authorized Adani Solar, Polycab Inverter & Secure Net-Meter distributor serving ${c.name}, ${c.state}. Wholesale 1-25 kW Solar KITs, ACDB/DCDB & BOS supply.`,
  heroSubtitle: `Direct OEM wholesale supply of Adani Solar Panels, Polycab Inverters, Secure DLMS Meters & BOS hardware for ${c.focus}.`,
  localCopy: `Amrit Electricals powers solar installers, electrical contractors, and commercial enterprises in ${c.name} with 100% genuine Tier-1 solar equipment. From 1-Box Turnkey Solar KITs (1–25 kW) to MSEDCL-compliant LTCT net-meters, CITEL SPDs, and Polycab DC cables, we ensure zero sourcing delays and 25-year OEM warranty backing.`,
  faqs: buildCityFaqs(c.name),
}));
