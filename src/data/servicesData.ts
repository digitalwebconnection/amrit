export interface ServiceSpec {
  label: string;
  value: string;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  category: string;
  brand: string;
  description: string;
  detailedDescription: string;
  image: string;
  tags: string[];
  specs: ServiceSpec[];
  highlights: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "solar-epc",
    num: "01",
    title: "Solar Rooftop EPC",
    category: "Residential & Commercial",
    brand: "Adani Solar & Polycab",
    description:
      "Turnkey rooftop solar plants engineered for maximum yield with statutory DISCOM net-metering.",
    detailedDescription:
      "Amrit Electricals delivers end-to-end rooftop solar EPC solutions for homes, commercial complexes, factories, and institutions. From site survey and structural design to Tier-1 Adani Solar module installation, Polycab inverter commissioning, and DISCOM net-metering approvals, every plant is built for 25+ years of high-yield generation.",
    image: "/images/services/solar_rooftop.webp",
    tags: ["Up to 80% Savings", "25-Yr Performance"],
    specs: [
      { label: "System Capacity", value: "1 kW to 1 MW+ (On-Grid / Hybrid)" },
      {
        label: "Solar Modules",
        value: "Adani Solar Tier-1 Mono PERC / TOPCon",
      },
      {
        label: "Inverter Partner",
        value: "Polycab Grid-Tie & Hybrid Inverters",
      },
      { label: "Grid Approval", value: "Full DISCOM Net-Metering Support" },
      { label: "Performance Warranty", value: "25 Years Linear Power Output" },
      { label: "Engineering Standard", value: "IEC & MNRE Compliant Design" },
      { label: "Service Region", value: "Telangana, AP & Pan-India Supply" },
    ],
    highlights: [
      "Up to 80% reduction in monthly electricity bills",
      "Complete SLD design, earthing & lightning protection",
      "Dedicated post-installation monitoring & OEM warranty support",
    ],
  },
  {
    id: "solar-kits",
    num: "02",
    title: "Turnkey Solar KITs",
    category: "1-Box Complete Solution",
    brand: "Adani Solar & Polycab",
    description:
      "Complete 1 kW to 25 kW solar packages with panels, inverters, and BOS ready for dispatch.",
    detailedDescription:
      "Our pre-engineered 1-Box Solar KITs eliminate sourcing delays for EPC contractors and installers. Each kit arrives ex-stock from our Secunderabad depot with matched Adani Solar PV modules, Polycab string inverters, pre-wired ACDB/DCDB boxes, DC cables, CITEL SPDs, and earthing accessories.",
    image: "/images/services/solar_kits.webp",
    tags: ["1 kW – 25 kW Ready", "Zero Sourcing Delays"],
    specs: [
      {
        label: "Available Ratings",
        value: "1 kW, 3 kW, 5 kW, 10 kW, 15 kW, 25 kW",
      },
      { label: "Phase Options", value: "Single Phase & Three Phase" },
      {
        label: "Included Modules",
        value: "Adani Solar High-Efficiency PV Panels",
      },
      {
        label: "Included Inverter",
        value: "Polycab On-Grid / Hybrid Inverter",
      },
      { label: "BOS Components", value: "ACDB, DCDB, DC Cable, MC4, Earthing" },
      {
        label: "Dispatch Readiness",
        value: "Ex-Stock Ready • Secunderabad Depot",
      },
      { label: "Minimum Order Qty", value: "1 Complete Kit" },
    ],
    highlights: [
      "Zero component mismatch or procurement delays",
      "Pre-wired protection boxes for faster rooftop installation",
      "PM Surya Ghar & commercial rooftop ready",
    ],
  },
  {
    id: "inverters",
    num: "03",
    title: "Polycab Solar Inverters",
    category: "Grid-Tie & Hybrid",
    brand: "Polycab",
    description:
      "High-efficiency on-grid string inverters with 98.8% MPPT yield and cloud telemetry.",
    detailedDescription:
      "As an Authorized Channel Partner for Polycab Solar, we supply the complete range of single-phase and three-phase on-grid string inverters. Engineered with dual/multi-MPPT trackers, wide DC input voltage windows, IP65 outdoor protection, and built-in Wi-Fi/GPRS monitoring for reliable solar power conversion.",
    image: "/images/services/solar_inverters.webp",
    tags: ["98.8% MPPT Yield", "PM KUSUM Approved"],
    specs: [
      { label: "Brand", value: "Polycab" },
      {
        label: "Phase",
        value: "Single Phase (1–6 kW) & Three Phase (5–110 kW)",
      },
      { label: "Max Efficiency", value: "Up to 98.8% MPPT Yield" },
      {
        label: "Protection Rating",
        value: "IP65 Outdoor Weatherproof Enclosure",
      },
      { label: "Monitoring", value: "Wi-Fi / GPRS Cloud Telemetry App" },
      { label: "Compliance", value: "IEC 62109, BIS & PM KUSUM Approved" },
      { label: "Minimum Order Qty", value: "1 Unit" },
    ],
    highlights: [
      "High conversion efficiency even in low-light conditions",
      "Built-in DC/AC surge protection and anti-islanding",
      "Pan-India Polycab authorized service & warranty",
    ],
  },
  {
    id: "energy-meters",
    num: "04",
    title: "DLMS Net-Meters & CTs",
    category: "DISCOM Statutory Sync",
    brand: "Secure & L&T",
    description:
      "Utility-approved Class 0.5S bi-directional meters and precision current transformers.",
    detailedDescription:
      "We supply DISCOM-approved Secure and L&T DLMS bidirectional net-meters, solar generation meters, and precision Resin-Cast Current Transformers (CTs). Every meter is calibrated for accurate import/export energy recording and smooth utility inspection.",
    image: "/images/services/energy_meters.webp",
    tags: ["Utility Pre-Approved", "Class 0.5S Accuracy"],
    specs: [
      { label: "Brand", value: "Secure / L&T (Schneider)" },
      {
        label: "Meter Type",
        value: "DLMS Bidirectional Net & Generation Meter",
      },
      { label: "Accuracy Class", value: "Class 1.0 / Class 0.5S" },
      { label: "Phase", value: "1-Phase (10-60A) & 3-Phase (CT Operated)" },
      {
        label: "Communication",
        value: "Optical Port / RS-485 / DLMS Protocol",
      },
      { label: "CT Ratios", value: "50/5A up to 1000/5A Precision CTs" },
      { label: "Minimum Order Qty", value: "1 Piece" },
    ],
    highlights: [
      "Pre-approved across Telangana & AP DISCOMs",
      "Tamper-evident enclosure with high-contrast LCD",
      "Ready stock of CT-operated and whole-current meters",
    ],
  },
  {
    id: "bos-protection",
    num: "05",
    title: "Balance of System (BOS)",
    category: "Electrical Protection",
    brand: "Polycab & CITEL",
    description:
      "IP65 ACDB/DCDB boxes, flame-retardant DC cables, and CITEL Type 1+2 surge arresters.",
    detailedDescription:
      "Protect your solar investment with genuine Balance of System (BOS) hardware. Our inventory includes pre-wired IP65 ACDB & DCDB distribution boxes, CITEL Type 1+2 AC/DC Surge Protection Devices (SPDs), Polycab TÜV-certified solar DC cables, and maintenance-free chemical earthing electrodes.",
    image: "/images/services/bos_protection.webp",
    tags: ["IP65 Weatherproof", "CITEL Type 1+2 SPD"],
    specs: [
      {
        label: "Distribution Boxes",
        value: "Pre-wired IP65 ACDB & DCDB (1-in-1 to 4-in-4)",
      },
      {
        label: "Surge Protection",
        value: "CITEL Type 1+2 & Type 2 (600V / 1000V DC)",
      },
      { label: "Max Discharge Current", value: "40 kA (8/20 µs)" },
      {
        label: "Solar DC Cables",
        value: "Polycab 4 sq.mm / 6 sq.mm TÜV EN 50618",
      },
      {
        label: "Earthing Range",
        value: "Copper Bonded Chemical Earthing & Arresters",
      },
      { label: "Country of Origin", value: "Made in India / France (CITEL)" },
      { label: "Minimum Order Qty", value: "1 Piece / 1 Coil" },
    ],
    highlights: [
      "Flame-retardant, UV-resistant & hydrolysis-proof cabling",
      "CITEL SPDs safeguard inverters from lightning & grid surges",
      "Complete HT/LT electrical protection under one roof",
    ],
  },
  {
    id: "engineering-support",
    num: "06",
    title: "EPC Engineering Support",
    category: "Turnkey Technical Support",
    brand: "Amrit Electricals Engineering",
    description:
      "Dedicated certified engineers providing system sizing, SLD design, and testing support.",
    detailedDescription:
      "Beyond wholesale equipment supply, our in-house solar and electrical engineering team partners with installers and commercial clients for load analysis, Single Line Diagram (SLD) preparation, string sizing, earthing design, and commissioning assistance.",
    image: "/images/services/solar_engineering.webp",
    tags: ["SLD & System Sizing", "Dedicated Engineers"],
    specs: [
      {
        label: "Service Scope",
        value: "System Sizing, SLD & BOM Optimization",
      },
      {
        label: "Design Tools",
        value: "PVsyst Simulation & AutoCAD Electrical",
      },
      {
        label: "Project Scale",
        value: "Residential, Commercial & Industrial Plants",
      },
      {
        label: "Testing Support",
        value: "Earth Resistance, IV Curve & Insulation",
      },
      { label: "Documentation", value: "DISCOM & CEIG Technical Submissions" },
      { label: "Support Mode", value: "On-Site & Remote Engineering Desk" },
      { label: "Experience", value: "20+ Years Electrical & Solar EPC" },
    ],
    highlights: [
      "Accurate string sizing to maximize inverter MPPT yield",
      "Complete technical BOM & earthing layout documentation",
      "Direct coordination with our Secunderabad supply depot",
    ],
  },
];
