// Centralised content & curated documentary WebP media for Portiva Logistics Consult (Accra, Ghana)
// Set whatsappNumber (e.g. '23324XXXXXXX') and phoneDisplay once your dedicated business line goes live.

export const COMPANY_INFO = {
  name: 'Portiva Logistics Consult',
  shortName: 'Portiva',
  tagline: 'Clear process. Honest pricing. Goods handled properly from port to door.',
  location: 'Accra, Ghana',
  address: 'Spintex – Tema Motorway Corridor, Accra, Ghana',
  digitalAddress: 'Shared upon appointment & dispatch booking',
  phoneDisplay: 'Accra Operations Desk',
  whatsappNumber: '', // Add 12-digit Ghana WhatsApp number without '+' (e.g. '233240000000') when active
  email: 'info@portivalogistics.com',
  website: 'www.portivalogistics.com',
  canonicalBase: 'https://www.portivalogistics.com',
  orcNumber: 'Provided in corporate vendor onboarding pack',
  graTin: 'Provided on formal tax invoice & onboarding',
  hoursWeekday: 'Mon – Fri, 8:00 AM – 5:30 PM',
  hoursSaturday: 'Sat, 9:00 AM – 2:00 PM',
  hoursNote: 'Scheduled Tema Port, KIA, and urgent operational dispatch available outside standard hours.',
};

export function buildDirectMessageHref(message, subject = 'Logistics Enquiry — Portiva Logistics Consult') {
  const num = (COMPANY_INFO.whatsappNumber || '').replace(/\D/g, '');
  if (num.length >= 10 && !/^2330+$/.test(num)) {
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export function hasLiveWhatsApp() {
  const num = (COMPANY_INFO.whatsappNumber || '').replace(/\D/g, '');
  return num.length >= 10 && !/^2330+$/.test(num);
}

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'Portiva Logistics Consult — Freight, Customs, Warehousing & Fleet | Accra, Ghana',
    description:
      'Accra, Ghana logistics and supply chain firm for Tema Port & KIA freight forwarding, ICUMS customs clearance assistance, warehousing, haulage, courier delivery, and corporate fleet management.',
  },
  services: {
    path: '/services',
    title: 'Logistics Services in Accra, Tema Port & KIA | Portiva Logistics Consult',
    description:
      'Explore Portiva’s five Ghana services: sea and air freight, pre-arrival ICUMS customs assistance, flexible Accra warehousing, nationwide haulage, corporate fleet management, and supply chain consulting.',
  },
  tools: {
    path: '/tools',
    title: 'Ghana Landed-Cost Calculator & Tema Pre-Arrival Checklist | Portiva Logistics',
    description:
      'Model your Ghana CIF landed cost, statutory GRA duty bands, and Tema Port demurrage risk, or score your incoming shipment’s ICUMS document readiness.',
  },
  quote: {
    path: '/quote',
    title: 'Request an Itemised Logistics Quote in Ghana | Portiva Logistics Consult',
    description:
      'Build a structured quote for Tema Port clearing, KIA air cargo, nationwide haulage, Accra storage, or corporate travel. Statutory duties and Portiva fees are quoted separately.',
  },
  guides: {
    path: '/guides',
    title: 'Ghana Import, Tema Port & Customs Guides | Portiva Logistics Consult',
    description:
      'Plain-English guides for Ghanaian importers on avoiding Tema Port demurrage, understanding port rent vs. detention, and calculating real landed cost before ordering.',
  },
  about: {
    path: '/about',
    title: 'About & Operating Standards | Portiva Logistics Consult Accra',
    description:
      'How Portiva Logistics Consult operates in Accra in line with ORC, GRA ICUMS, and Ghana Shippers’ Authority guidelines, working with appropriately licensed partners.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Accra Logistics Desk | Portiva Logistics Consult Ghana',
    description:
      'Reach our Accra coordinator for Tema Port clearance, KIA pickups, commercial storage, and nationwide Ghana haulage.',
  },
};

export const HERO_SLIDES = [
  {
    id: 'tema-sea',
    label: 'Tema Port Sea Freight',
    location: 'Tema Port Maritime Gateway',
    image: '/images/optimized/hero-tema-port-maritime.webp',
    alt: 'Deep-water maritime gantry cranes and container terminal yard at golden hour serving Tema Port imports and exports',
    width: 1344,
    height: 756,
  },
  {
    id: 'kia-air',
    label: 'KIA Air Cargo',
    location: 'Kotoka International Airport (KIA)',
    image: '/images/optimized/hero-kia-air-cargo.webp',
    alt: 'Wide-body cargo aircraft with ULD containers and palletised air freight staged on an international airport tarmac at dusk',
    width: 1152,
    height: 864,
  },
  {
    id: 'accra-fleet',
    label: 'Corporate Fleet',
    location: 'Accra & Upcountry Mobility',
    image: '/images/optimized/accra-executive-suv-fleet.webp',
    alt: 'Lineup of executive 4x4 SUVs staged for corporate and project travel in Ghana',
    width: 1000,
    height: 1000,
  },
];

export const MARQUEE_ROUTES = [
  'Tema Port — FCL & LCL Sea Freight',
  'Kotoka International Airport (KIA) — Air Cargo & Transfers',
  'Greater Accra — Same-Day Commercial Courier',
  'Accra ↔ Kumasi — Scheduled Cargo Haulage',
  'Tema ↔ Takoradi — Industrial & Project Cargo',
  'Northern Corridor — Tamale & NGO Field Transport',
  'China • UK • USA • Europe • UAE → Ghana',
  'ECOWAS & AfCFTA Export Documentation',
];

export const SERVICES = [
  {
    id: 'freight',
    slug: 'freight-forwarding',
    code: '01',
    shortTitle: 'Freight & Haulage',
    badge: 'Sea, Air & Road',
    heroHeadline: 'Sea, air and road freight across Ghana.',
    seoTitle: 'Freight Forwarding, Container Haulage & Courier in Ghana | Portiva Logistics',
    seoDescription:
      'FCL and LCL sea freight into Tema Port, priority air cargo via KIA, nationwide truck haulage to Kumasi, Takoradi and Tamale, plus same-day Accra courier.',
    image: '/images/optimized/tema-port-container-vessel.webp',
    heroImage: '/images/optimized/hero-tema-port-maritime.webp',
    imageAlt: 'Container ship guided by tugboats into berth alongside yellow gantry cranes',
    stats: [
      { label: 'Gateways', value: 'Tema Port & KIA' },
      { label: 'Road Coverage', value: 'All 16 Regions' },
      { label: 'Metro Dispatch', value: 'Same-Day Accra' },
    ],
    gallery: [
      {
        src: '/images/optimized/tema-port-container-vessel.webp',
        alt: 'Container vessel guided into port berth alongside gantry cranes for sea freight discharge',
        caption: 'Tema Port FCL & LCL Sea Freight',
      },
      {
        src: '/images/optimized/kia-freighter-nose-loading.webp',
        alt: 'Nose-loading cargo freighter receiving netted air cargo pallets on the tarmac',
        caption: 'KIA Priority Air Freight',
      },
      {
        src: '/images/optimized/ghana-highway-container-haulage.webp',
        alt: 'Cab-over container haulage truck transporting a 40ft container along a Ghanaian trunk highway',
        caption: 'Tema–Kumasi–Takoradi Container Haulage',
      },
    ],
    capabilities: [
      {
        tag: 'International Lanes',
        title: 'Sea & Air Freight Into Ghana',
        detail: '20ft/40ft FCL, shared LCL groupage, and priority KIA air cargo from China, Europe, UK, US, and UAE.',
        image: '/images/optimized/tema-port-container-vessel.webp',
      },
      {
        tag: 'Regional Corridors',
        title: 'Nationwide Heavy & Box Haulage',
        detail: 'Tracked container and flatbed dispatch from Tema straight to Kumasi, Takoradi, Tamale, and regional depots.',
        image: '/images/optimized/ghana-highway-container-haulage.webp',
      },
      {
        tag: 'Greater Accra',
        title: 'Same-Day Commercial Courier',
        detail: 'Scheduled van and parcel runs across Spintex, Osu, Tema, and East Legon with signed waybills and photos.',
        image: '/images/optimized/accra-commercial-van-fleet.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Lane & Mode Lock', note: 'Confirm FCL, LCL, air, or truck capacity and transit dates upfront.' },
      { step: '02', title: 'Itemised Cedi Quote', note: 'Freight, terminal fees, haulage, and Portiva fee listed separately.' },
      { step: '03', title: 'Live Transit Updates', note: 'Milestone updates at loading, vessel/flight arrival, and highway dispatch.' },
      { step: '04', title: 'Signed Handover', note: 'Waybill signature, delivery photo proof, and empty-box return confirmed.' },
    ],
    metricLabel: 'Coverage',
    metricValue: 'Tema, KIA & All 16 Regions',
    title: 'Freight Forwarding, Shipping, Haulage & Courier',
    summary:
      'Sea and air cargo into Tema Port and KIA, nationwide truck haulage, and same-day Accra commercial courier dispatch.',
    proofBullets: [
      '20ft/40ft FCL, shared LCL groupage, and urgent KIA air freight from China, Europe, UK, US & UAE.',
      'Direct haulage from Tema to Kumasi, Takoradi, Tamale, Sunyani, Cape Coast, and Ho.',
      'Same-day Greater Accra commercial courier with signed waybills and photo proof.',
    ],
    ctaLabel: 'Quote Freight or Haulage',
    idealFor: 'Importers, wholesalers, contractors, and diaspora shippers',
    quotePreset: 'freight',
    deliverables: [
      'Sea freight (20ft/40ft FCL and shared LCL/groupage) into Tema Port and air cargo into KIA',
      'Trade lane coordination connecting Ghana with China, Europe, the UK, the US, and the UAE',
      'Container, flatbed, and box-truck haulage from Tema and Accra to Kumasi, Takoradi, Tamale, Sunyani, Cape Coast, and Ho',
      'Same-day and scheduled commercial courier delivery across Greater Accra and Tema',
      'Import and export cargo handling with signed waybills and photo proof of delivery',
    ],
  },
  {
    id: 'customs',
    slug: 'customs-clearance',
    code: '02',
    shortTitle: 'Customs Assistance',
    badge: 'ICUMS & Pre-Arrival',
    heroHeadline: 'Fix shipping paperwork before the ship docks.',
    seoTitle: 'Tema Port & KIA Customs Clearance Assistance (ICUMS) | Portiva Logistics',
    seoDescription:
      'Pre-arrival commercial invoice, HS code, and ICUMS verification 7–10 days before ETA, with clearance executed through licensed customs house agents.',
    image: '/images/optimized/tema-port-quay-operations.webp',
    heroImage: '/images/optimized/tema-port-quay-operations.webp',
    imageAlt: 'Deep-water container quay with gantry cranes unloading a berthed vessel',
    stats: [
      { label: 'Audit Window', value: '7–10 Days Pre-ETA' },
      { label: 'Customs System', value: 'GRA ICUMS Aligned' },
      { label: 'Billing Structure', value: 'Duties Separated' },
    ],
    gallery: [
      {
        src: '/images/optimized/tema-port-quay-operations.webp',
        alt: 'Overhead view of container terminal quay, gantry cranes, and stacked boxes',
        caption: 'Tema Terminal Quay Coordination',
      },
      {
        src: '/images/optimized/tema-port-yard-coordinator.webp',
        alt: 'Port operations coordinator checking container release details beside a reach stacker',
        caption: 'Pre-Arrival Manifest & Release Checks',
      },
      {
        src: '/images/optimized/tema-container-inspection.webp',
        alt: 'Port supervisor in hard hat supervising container bay inspection',
        caption: 'Supervised Terminal Inspection',
      },
    ],
    capabilities: [
      {
        tag: 'Pre-Arrival Audit',
        title: 'Invoice, BL & Permit Verification',
        detail: 'We check consignee names, weights, descriptions, and FDA/GSA/EPA permits before the ship docks.',
        image: '/images/optimized/tema-port-yard-coordinator.webp',
      },
      {
        tag: 'Licensed ICUMS Filing',
        title: 'Authorised Clearing Execution',
        detail: 'Clearance runs strictly through appropriately licensed customs house agents under GRA procedures.',
        image: '/images/optimized/tema-port-quay-operations.webp',
      },
      {
        tag: 'Demurrage Defence',
        title: 'Fast Release & Export Papers',
        detail: 'Coordinated terminal exams, Delivery Orders, and ECOWAS/AfCFTA outbound export documentation.',
        image: '/images/optimized/tema-container-inspection.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Draft Paper Audit', note: 'Send draft BL/AWB, invoice, and packing list 7–10 days before arrival.' },
      { step: '02', title: 'HS Code & Duty Line', note: 'Confirm classification and separate statutory GRA duties in writing.' },
      { step: '03', title: 'Licensed ICUMS Filing', note: 'File and supervise terminal exam through authorised clearing partners.' },
      { step: '04', title: 'Gate-Out Inside Free Days', note: 'Truck positioned early so cargo clears before port rent starts.' },
    ],
    metricLabel: 'Focus',
    metricValue: 'Documents Audited Before ETA',
    title: 'Import/Export & Customs Clearance Assistance',
    summary:
      'Early invoice and HS code checks before ETA, with clearance arranged through appropriately licensed customs house agents.',
    proofBullets: [
      'Pre-arrival audit of Invoices, Packing Lists, BL/AWB & permits 7–10 days before ETA.',
      'Clearance executed through licensed customs house agents under GRA ICUMS rules.',
      'Statutory GRA duties, terminal fees, and Portiva fees separated on every quote.',
    ],
    ctaLabel: 'Check Import Documents',
    idealFor: 'Commercial importers, trading firms, exporters, and diaspora shippers',
    quotePreset: 'customs',
    deliverables: [
      'Pre-arrival checks of Commercial Invoices, Packing Lists, Bills of Lading, Air Waybills, and Certificates of Origin',
      'HS code verification and ICUMS readiness review to catch errors before free days begin',
      'Customs clearance arranged through appropriately licensed customs house agents in line with GRA Customs procedures',
      'Written separation of statutory duties, port rent/terminal charges, and service fees',
      'Export documentation guidance for ECOWAS, AfCFTA, and overseas buyers',
    ],
  },
  {
    id: 'warehousing',
    slug: 'warehousing-fulfilment',
    code: '03',
    shortTitle: 'Warehousing & Fulfilment',
    badge: 'Storage, Crating & SME',
    heroHeadline: 'Flexible commercial storage in Accra and Tema.',
    seoTitle: 'Commercial Warehousing, Export Crating & SME Fulfilment Accra | Portiva',
    seoDescription:
      'Short-term and monthly pallet or carton storage along the Accra–Tema corridor, inventory cycle counts, protective export crating, and daily SME order dispatch.',
    image: '/images/optimized/accra-commercial-warehouse.webp',
    heroImage: '/images/optimized/accra-commercial-warehouse.webp',
    imageAlt: 'Modern commercial warehouse in the Accra-Tema corridor with palletised cargo racks and wooden export crates',
    stats: [
      { label: 'Locations', value: 'Accra & Tema Corridor' },
      { label: 'Terms', value: 'Short-Term & Monthly' },
      { label: 'Fulfilment', value: 'Daily Order Packing' },
    ],
    gallery: [
      {
        src: '/images/optimized/accra-commercial-warehouse.webp',
        alt: 'Modern commercial warehouse with palletised cargo racks and wooden export crates',
        caption: 'Accra–Tema Commercial Storage',
      },
      {
        src: '/images/optimized/accra-warehouse-inventory-audit.webp',
        alt: 'Two warehouse supervisors reviewing digital inventory records beside pallet racking and forklift',
        caption: 'Bin Tracking & Cycle Counts',
      },
      {
        src: '/images/optimized/accra-export-packaging-measurement.webp',
        alt: 'Cargo handler measuring a shrink-wrapped export carton at a commercial loading bay',
        caption: 'Protective Export Crating & Packing',
      },
    ],
    capabilities: [
      {
        tag: 'Flexible Storage',
        title: 'Commercial Pallet & Carton Bays',
        detail: 'Hold seasonal overflow or wholesale imports along the Accra–Tema corridor without multi-year leases.',
        image: '/images/optimized/accra-commercial-warehouse.webp',
      },
      {
        tag: 'Stock Visibility',
        title: 'Devanning & Cycle Counts',
        detail: 'Supervised container offloading, bin labelling, and scheduled stock reports you can reconcile easily.',
        image: '/images/optimized/accra-warehouse-inventory-audit.webp',
      },
      {
        tag: 'Crating & Fulfilment',
        title: 'Export Packaging & SME Dispatch',
        detail: 'Wooden export crating, shrink-wrapping, and daily e-commerce order packing with signed delivery.',
        image: '/images/optimized/accra-export-packaging-measurement.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Bay Sizing', note: 'Match pallet or sqm space to your incoming volume and duration.' },
      { step: '02', title: 'Supervised Intake', note: 'Tally cartons on arrival, flag damage immediately, and log bin locations.' },
      { step: '03', title: 'Pack or Crate', note: 'Prepare daily B2B/e-commerce orders or build protective export crates.' },
      { step: '04', title: 'Tracked Dispatch', note: 'Hand off to Accra couriers or regional haulage with stock updates.' },
    ],
    metricLabel: 'Flexibility',
    metricValue: 'Short-Term & Monthly Bays',
    title: 'Warehousing, Inventory, Cargo Handling & Packaging',
    summary:
      'Flexible Accra–Tema storage without long leases, careful handling, export crating, and daily e-commerce fulfilment.',
    proofBullets: [
      'Short- and medium-term pallet or carton bays along the Accra and Tema corridor.',
      'Stock receiving, cycle counts, container devanning, shrink-wrapping, and export crating.',
      'Daily SME and e-commerce order packing with nationwide courier dispatch.',
    ],
    ctaLabel: 'Request Storage Quote',
    idealFor: 'E-commerce brands, FMCG distributors, and overflow importers',
    quotePreset: 'warehousing',
    deliverables: [
      'Flexible short- and medium-term commercial storage in Accra and the Tema corridor',
      'Stock receiving, bin tracking, cycle counts, and periodic inventory reports',
      'Supervised container devanning, loading, offloading, and general cargo handling',
      'Labelling, repacking, shrink-wrapping, and wooden export crating for fragile goods',
      'SME and e-commerce fulfilment — stock holding, order packing, and nationwide dispatch',
    ],
  },
  {
    id: 'fleet',
    slug: 'corporate-fleet',
    code: '04',
    shortTitle: 'Fleet & Corporate Travel',
    badge: 'KIA Transfers & 4x4 Fleet',
    heroHeadline: 'Punctual KIA transfers and 4x4 field fleets.',
    seoTitle: 'Corporate Fleet Management & KIA Airport Transfers Accra | Portiva Logistics',
    seoDescription:
      'Flight-tracked KIA executive pickups, Accra business runs, vetted 4x4 upcountry NGO and project vehicles, plus institutional fleet maintenance oversight.',
    image: '/images/optimized/accra-executive-suv-fleet.webp',
    heroImage: '/images/optimized/accra-executive-suv-fleet.webp',
    imageAlt: 'Lineup of black and bronze Toyota Land Cruiser executive 4x4 SUVs ready for corporate dispatch in Accra',
    stats: [
      { label: 'Airport Runs', value: 'Flight-Tracked KIA' },
      { label: 'Field Vehicles', value: 'Vetted 4x4 & Saloons' },
      { label: 'Fleet Control', value: 'Fuel & Service Logs' },
    ],
    gallery: [
      {
        src: '/images/optimized/accra-executive-suv-fleet.webp',
        alt: 'Lineup of executive Toyota Land Cruiser 4x4 SUVs ready for Accra and upcountry dispatch',
        caption: 'Executive & NGO 4x4 Fleet',
      },
      {
        src: '/images/optimized/accra-commercial-van-fleet.webp',
        alt: 'Row of white commercial vans staged at a distribution depot',
        caption: 'Commercial Van & Shuttle Pool',
      },
      {
        src: '/images/optimized/hero-accra-executive-fleet.webp',
        alt: 'Dark navy executive SUV parked outside a contemporary Accra office complex',
        caption: 'Accra Corporate & Embassy Mobility',
      },
    ],
    capabilities: [
      {
        tag: 'Airport & VIP',
        title: 'Flight-Tracked KIA Transfers',
        detail: 'Punctual tarmac-to-hotel pickups for visiting executives, boards, embassies, and conference guests.',
        image: '/images/optimized/hero-accra-executive-fleet.webp',
      },
      {
        tag: 'Upcountry Projects',
        title: 'Vetted 4x4 Project & NGO Runs',
        detail: 'Experienced corridor drivers and clean 4x4s for multi-day site trips to Kumasi, Takoradi, and Tamale.',
        image: '/images/optimized/accra-executive-suv-fleet.webp',
      },
      {
        tag: 'Institutional Fleets',
        title: 'Scheduling, Fuel & Service Logs',
        detail: 'Driver rosters, preventive maintenance tracking, and fuel-cost controls for company vehicle pools.',
        image: '/images/optimized/accra-commercial-van-fleet.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Itinerary & Flight Sync', note: 'Share flight numbers, passenger count, or upcountry route schedule.' },
      { step: '02', title: 'Vehicle & Driver Match', note: 'Assign inspected saloon, 4x4 Land Cruiser, or van with vetted driver.' },
      { step: '03', title: 'Punctual Execution', note: 'Driver staged ahead of pickup with live coordinator check-ins.' },
      { step: '04', title: 'Clean Monthly Billing', note: 'Consolidated trip logs and itemised invoices for corporate accounts.' },
    ],
    metricLabel: 'Standard',
    metricValue: 'Vetted Drivers • On-Time KIA',
    title: 'Vehicle Fleet & Corporate Travel Management',
    summary:
      'Flight-tracked KIA pickups, Accra corporate runs, vetted upcountry 4x4 travel, and institutional fleet oversight.',
    proofBullets: [
      'Punctual Kotoka International Airport (KIA) pickups and delegation transport.',
      'Vetted 4x4 drivers for Kumasi, Takoradi, Tamale, and NGO field deployments.',
      'Company fleet scheduling, maintenance logs, and fuel-spend monitoring.',
    ],
    ctaLabel: 'Book Corporate Transport',
    idealFor: 'Corporates, NGOs, embassies, visiting executives, and field teams',
    quotePreset: 'fleet',
    deliverables: [
      'Flight-tracked Kotoka International Airport (KIA) executive pickups and drop-offs',
      'Accra business runs, staff shuttles, and multi-day upcountry project trips with vetted drivers',
      'Conference, delegation, field-audit, and institutional event transport coordination',
      'Company fleet support: vehicle scheduling, driver oversight, and routine maintenance logs',
      'Fuel-usage and vehicle-cost monitoring to keep institutional fleets dependable',
    ],
  },
  {
    id: 'consulting',
    slug: 'supply-chain-consulting',
    code: '05',
    shortTitle: 'Supply Chain Consulting',
    badge: 'Landed Cost & Advisory',
    heroHeadline: 'Know your landed cost before paying suppliers.',
    seoTitle: 'Logistics & Import Landed-Cost Consulting in Ghana | Portiva Logistics',
    seoDescription:
      'Pre-import landed-cost modelling, logistics spend audits, SME dispatch workflow setup, and vendor vetting for Ghanaian importers and distributors.',
    image: '/images/optimized/accra-warehouse-stock-check.webp',
    heroImage: '/images/optimized/tema-port-aerial-berth.webp',
    imageAlt: 'Inventory specialist verifying commercial warehouse shelving stock against manifest sheets',
    stats: [
      { label: 'Timing', value: 'Pre-Order CIF Modelling' },
      { label: 'Audit Scope', value: 'Port, Duty & Haulage' },
      { label: 'Outcome', value: 'Unit-Margin Clarity' },
    ],
    gallery: [
      {
        src: '/images/optimized/tema-port-aerial-berth.webp',
        alt: 'Aerial view of container vessel discharge and terminal yard logistics',
        caption: 'Pre-Import Landed-Cost Modelling',
      },
      {
        src: '/images/optimized/accra-warehouse-stock-check.webp',
        alt: 'Inventory specialist verifying commercial stock shelves inside storage facility',
        caption: 'Warehouse & Inventory Controls',
      },
      {
        src: '/images/optimized/accra-freight-coordinator.webp',
        alt: 'Logistics coordinator reviewing container routing on a tablet in a shipping yard',
        caption: 'Route & Partner Vetting',
      },
    ],
    capabilities: [
      {
        tag: 'Pre-Order Modelling',
        title: 'Unit Landed-Cost Breakdown',
        detail: 'Calculate CIF, HS duty bands, levies, port handling, haulage, and FX buffer before paying suppliers.',
        image: '/images/optimized/tema-port-aerial-berth.webp',
      },
      {
        tag: 'Spend Reviews',
        title: 'Port & Transport Leakage Audit',
        detail: 'Pinpoint recurring demurrage, inflated local charges, and inefficient haulage routes.',
        image: '/images/optimized/accra-warehouse-stock-check.webp',
      },
      {
        tag: 'SME Operations',
        title: 'Dispatch & Partner Vetting',
        detail: 'Set up practical stock controls, delivery zones, and vetted clearing or trucking partners.',
        image: '/images/optimized/accra-freight-coordinator.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Proforma Review', note: 'Share supplier proforma invoice or past 3 months of shipping bills.' },
      { step: '02', title: 'Cost & Risk Model', note: 'Map exact HS bands, terminal fees, corridor transport, and free-day risks.' },
      { step: '03', title: 'Action Blueprint', note: 'Receive a concise cedi-per-unit sheet and operational recommendations.' },
      { step: '04', title: 'Execution Support', note: 'Optional hands-on rollout with Portiva managing your next consignment.' },
    ],
    metricLabel: 'Outcome',
    metricValue: 'Know Margins Before Ordering',
    title: 'Logistics & Supply Chain Consulting',
    summary:
      'Pre-import landed-cost modelling, logistics spend audits, and practical dispatch workflows for growing Ghanaian SMEs.',
    proofBullets: [
      'Full CIF, HS duty, port fee, and haulage estimates before paying overseas suppliers.',
      'Supply chain audits that expose avoidable demurrage and transport waste.',
      'Dispatch routes, inventory controls, and vetted logistics partner selection.',
    ],
    ctaLabel: 'Book Supply Chain Review',
    idealFor: 'Growing SMEs, new importers, distributors, and operations leads',
    quotePreset: 'consulting',
    deliverables: [
      'Pre-import planning and landed-cost estimates before placing overseas supplier orders',
      'Supply chain spend audits to cut preventable demurrage, storage, and haulage waste',
      'Distribution route planning, dispatch workflows, and stock controls for SMEs',
      'Independent vetting of logistics partners for new product lines or institutional projects',
    ],
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Port & Sea',
  'Air Cargo',
  'Warehousing',
  'Haulage & Courier',
  'Corporate Fleet',
];

// Tightly art-directed 10-frame documentary lookbook (zero posed camera-grinning stock cliches)
export const OPERATIONS_GALLERY = [
  {
    id: 'gal-port-vessel',
    category: 'Port & Sea',
    quoteType: 'freight',
    location: 'Tema Maritime Corridor',
    title: 'FCL & LCL Vessel Arrival',
    caption: 'Manifest and Bill of Lading checks completed before vessel berth at Tema.',
    src: '/images/optimized/tema-port-container-vessel.webp',
    alt: 'Container ship guided by tugboats into port berth alongside yellow gantry cranes',
  },
  {
    id: 'gal-air-nose',
    category: 'Air Cargo',
    quoteType: 'freight',
    location: 'Kotoka Airport (KIA)',
    title: 'Priority Wide-Body Air Freight',
    caption: 'Netted palletised air cargo staged for rapid release and Accra delivery.',
    src: '/images/optimized/kia-freighter-nose-loading.webp',
    alt: 'Wide-body freighter aircraft with open nose door loading netted air cargo pallets',
  },
  {
    id: 'gal-warehouse-main',
    category: 'Warehousing',
    quoteType: 'warehousing',
    location: 'Accra – Tema Corridor',
    title: 'High-Bay Palletised Storage',
    caption: 'Commercial racking and wooden export crates on flexible monthly terms.',
    src: '/images/optimized/accra-commercial-warehouse.webp',
    alt: 'Modern Accra commercial warehouse with shrink-wrapped palletised goods and wooden crates',
  },
  {
    id: 'gal-fleet-suvs',
    category: 'Corporate Fleet',
    quoteType: 'fleet',
    location: 'Accra & Upcountry',
    title: 'Executive & Field 4x4 Pool',
    caption: 'Inspected Land Cruiser 4x4s with vetted drivers for KIA and regional projects.',
    src: '/images/optimized/accra-executive-suv-fleet.webp',
    alt: 'Lineup of black and bronze Toyota Land Cruiser executive 4x4 SUVs ready for dispatch',
  },
  {
    id: 'gal-port-quay',
    category: 'Port & Sea',
    quoteType: 'customs',
    location: 'Deep-Water Terminal',
    title: 'Quayside Discharge & ICUMS Prep',
    caption: 'Tracking discharge milestones so trucks position inside terminal free days.',
    src: '/images/optimized/tema-port-quay-operations.webp',
    alt: 'Overhead view of deep-water container terminal quay, gantry cranes, and container stacks',
  },
  {
    id: 'gal-delivery-van',
    category: 'Haulage & Courier',
    quoteType: 'freight',
    location: 'Greater Accra Metro',
    title: 'Same-Day Commercial Van Runs',
    caption: 'Unbranded commercial van fleet serving Spintex, Tema, Osu, and East Legon.',
    src: '/images/optimized/accra-commercial-van-fleet.webp',
    alt: 'Unbranded white commercial delivery vans staged at a distribution depot',
  },
  {
    id: 'gal-warehouse-pack',
    category: 'Warehousing',
    quoteType: 'warehousing',
    location: 'Export Packaging Bay',
    title: 'Dimensioning & Protective Crating',
    caption: 'Carton verification, shrink-wrapping, and crating before export or long-haul.',
    src: '/images/optimized/accra-export-packaging-measurement.webp',
    alt: 'Warehouse handler measuring a shrink-wrapped export carton beside a loading bay truck',
  },
  {
    id: 'gal-air-carts',
    category: 'Air Cargo',
    quoteType: 'customs',
    location: 'KIA Cargo Apron',
    title: 'Urgent Spares & Commercial Samples',
    caption: 'Air waybill verification and direct tarmac-to-office dispatch.',
    src: '/images/optimized/kia-air-cargo-tarmac-carts.webp',
    alt: 'Sealed air freight cartons staged on tarmac dollies beside an aircraft wing at dusk',
  },
  {
    id: 'gal-haulage-fleet',
    category: 'Haulage & Courier',
    quoteType: 'freight',
    location: 'N1 & N6 Trunk Corridors',
    title: 'Kumasi, Takoradi & Tamale Haulage',
    caption: 'Cab-over container and flatbed haulage from Tema Port to upcountry depots.',
    src: '/images/optimized/ghana-highway-container-haulage.webp',
    alt: 'Cab-over container truck carrying a 40ft container along a palm-lined Ghanaian highway',
  },
  {
    id: 'gal-port-stacks',
    category: 'Port & Sea',
    quoteType: 'customs',
    location: 'Tema Container Yard',
    title: 'Empty-Return & Detention Control',
    caption: 'Pre-booked offloading crews return empty containers inside shipping-line windows.',
    src: '/images/optimized/tema-port-container-stacks.webp',
    alt: 'Commercial stacks of 20ft and 40ft shipping containers at a maritime terminal',
  },
];

export const GHANA_HUBS = [
  {
    id: 'tema',
    name: 'Tema Port',
    shortName: 'Tema Port',
    region: 'Primary Maritime Gateway',
    coords: '5.67° N, 0.02° E',
    quoteType: 'customs',
    headline: 'FCL & LCL clearance, container haulage, and demurrage control.',
    description:
      'We check your Bill of Lading, invoice, and packing list before vessel arrival, arrange licensed ICUMS clearance, and position haulage early.',
    capabilities: [
      '20ft & 40ft FCL clearance and road haulage',
      'Shared LCL groupage cargo release',
      'Pre-arrival document & HS code review',
      'Empty container return scheduling',
    ],
    window: 'Document review starts 7–10 days before vessel ETA',
  },
  {
    id: 'kia',
    name: 'Kotoka International Airport',
    shortName: 'KIA',
    region: 'Air Cargo & Executive Gateway',
    coords: '5.61° N, 0.17° W',
    quoteType: 'fleet',
    headline: 'Urgent air cargo release and flight-tracked executive pickups.',
    description:
      'For time-critical spares, commercial samples, and visiting delegations — combining fast air-waybill coordination with punctual KIA transfers.',
    capabilities: [
      'Air cargo release & same-day Accra delivery',
      'Flight-tracked executive & NGO pickups',
      'Delegation and conference vehicle rosters',
      'Outbound air export crating & paperwork',
    ],
    window: 'Flight-tracked pickups & priority air cargo desk',
  },
  {
    id: 'accra',
    name: 'Accra & Spintex Corridor',
    shortName: 'Accra',
    region: 'Operations HQ & Storage',
    coords: '5.60° N, 0.19° W',
    quoteType: 'warehousing',
    headline: 'Same-day commercial courier, flexible storage, and SME fulfilment.',
    description:
      'Serving Spintex, Tema Motorway, Airport Residential, Osu, East Legon, and Industrial Area with commercial van runs and short-term storage bays.',
    capabilities: [
      'Same-day Greater Accra commercial courier',
      'Short- and medium-term pallet/carton bays',
      'Daily e-commerce packing & delivery proof',
      'Corporate fleet scheduling & maintenance logs',
    ],
    window: 'Same-day dispatch across Greater Accra',
  },
  {
    id: 'kumasi',
    name: 'Kumasi',
    shortName: 'Kumasi',
    region: 'Ashanti Commercial Hub (N6)',
    coords: '6.69° N, 1.62° W',
    quoteType: 'freight',
    headline: 'Direct Tema-to-Kumasi container and wholesale stock haulage.',
    description:
      'Vetted flatbed and box trucks moving cleared containers and wholesale goods up the N6 corridor with signed waybills.',
    capabilities: [
      'Full container & consolidated truck haulage',
      'Wholesale depot redistribution from Tema',
      'Vetted 4x4 corporate upcountry travel',
      'Signed waybills & handover photos',
    ],
    window: 'Next-day & scheduled weekly N6 runs',
  },
  {
    id: 'takoradi',
    name: 'Takoradi',
    shortName: 'Takoradi',
    region: 'Western Industrial Corridor (N1)',
    coords: '4.88° N, 1.76° W',
    quoteType: 'freight',
    headline: 'Industrial machinery haulage and Western Region site transport.',
    description:
      'Supporting engineering contractors and industrial suppliers moving equipment, crated spares, and field teams along the N1 coastal corridor.',
    capabilities: [
      'Project materials & machinery road haulage',
      'Protective wooden crating & lashing',
      '4x4 field vehicles for engineering teams',
      'Multi-day site transport coordination',
    ],
    window: 'Dedicated & scheduled N1 industrial runs',
  },
  {
    id: 'tamale',
    name: 'Tamale',
    shortName: 'Tamale',
    region: 'Northern & Sahel Link (N10)',
    coords: '9.40° N, 0.84° W',
    quoteType: 'fleet',
    headline: 'Long-haul project cargo and experienced NGO field transport.',
    description:
      'Dependable northern-corridor haulage and vetted upcountry drivers for NGOs, agribusinesses, and cross-border regional supply chains.',
    capabilities: [
      'NGO & donor project supply delivery',
      'Vetted 4x4 field vehicles & corridor drivers',
      'Long-haul cargo with scheduled check-ins',
      'ECOWAS cross-border export paperwork guidance',
    ],
    window: 'Scheduled long-haul & northern deployments',
  },
];

export const PORT_TO_DOOR_STAGES = [
  {
    step: '01',
    timing: '7–10 Days Before ETA',
    label: 'Pre-Arrival Paperwork Audit',
    title: 'Fix mistakes on paper, never at Tema.',
    body: 'Before your vessel docks or flight lands, our Accra desk checks your Commercial Invoice, Packing List, HS codes, and consignee details against ORC and GRA TIN records.',
    proof: 'Prevents valuation queries and Bill of Lading amendment delays.',
    image: '/images/optimized/tema-port-yard-coordinator.webp',
    alt: 'Port operations coordinator checking shipping manifest records beside container stacker',
    objectPosition: 'center 22%',
  },
  {
    step: '02',
    timing: 'Before Work Begins',
    label: 'Separated Cedi Quotation',
    title: 'Every cedi itemised on its own line.',
    body: 'You approve one written breakdown separating GRA statutory duties, shipping-line and terminal charges, road haulage, and Portiva’s service fee.',
    proof: 'No bundled "port charges" and no late-week invoice surprises.',
    image: '/images/optimized/tema-port-aerial-berth.webp',
    alt: 'Aerial view of container ship unloading beneath gantry cranes at maritime berth',
    objectPosition: 'center center',
  },
  {
    step: '03',
    timing: 'Clearance & Dispatch',
    label: 'Licensed Clearing & Haulage',
    title: 'Cleared cleanly. Dispatched inside free days.',
    body: 'Clearance runs through appropriately licensed customs house agents on ICUMS, loading straight onto vetted trucks or Accra commercial vans.',
    proof: 'Empty container return scheduled early to prevent detention fees.',
    image: '/images/optimized/ghana-highway-container-haulage.webp',
    alt: 'Cab-over container haulage truck transporting cleared 40ft container on Ghanaian trunk highway',
    objectPosition: 'center center',
  },
  {
    step: '04',
    timing: 'Handover & Closeout',
    label: 'Signed Waybill & Receipts',
    title: 'Delivered properly and ready for accounts.',
    body: 'Whether unloading in Spintex, Kumasi, Takoradi, or Tamale, your file closes with signed waybills, handover photos, and statutory receipts.',
    proof: 'One coordinator accountable from first brief to final delivery.',
    image: '/images/optimized/accra-warehouse-inventory-audit.webp',
    alt: 'Warehouse supervisors verifying stock records on a tablet beside pallet racking',
    objectPosition: 'center 20%',
  },
];

export const READINESS_CHECKS = [
  {
    id: 'consignee',
    label: 'Consignee name matches our ORC registration & GRA TIN letter-for-letter',
    riskNote: 'Mismatching names trigger Bill of Lading amendments and days of delay.',
  },
  {
    id: 'descriptions',
    label: 'Invoice lists exact product names & specs (not "General Merchandise")',
    riskNote: 'Vague descriptions cause ICUMS valuation queries and physical exams.',
  },
  {
    id: 'weights',
    label: 'Packing list cartons, gross weight & net weight match the BL / AWB',
    riskNote: 'Weight discrepancies stall clearance until revised papers arrive.',
  },
  {
    id: 'hscode',
    label: 'HS codes & regulatory permits (FDA / GSA / EPA if needed) are verified',
    riskNote: 'Missing permits after arrival trap cargo past port free days.',
  },
  {
    id: 'release',
    label: 'Original BL surrender or Telex Release is confirmed with supplier',
    riskNote: 'Shipping lines will not issue a Delivery Order without release.',
  },
  {
    id: 'haulage',
    label: 'Duty funding, haulage truck & offloading crew are lined up before ETA',
    riskNote: 'Prevents terminal port rent and empty-container detention charges.',
  },
];

export const PRINCIPLES = [
  {
    title: 'Fix issues on paper, not at Tema',
    body: 'Most port rent and demurrage starts with a small invoice typo. Early document checks protect your cash flow.',
  },
  {
    title: 'Show every cedi clearly',
    body: 'Statutory duties, shipping-line charges, haulage, and Portiva’s fee stay separated and itemised from day one.',
  },
  {
    title: 'Tell the truth early',
    body: 'If customs inspection or highway traffic shifts a schedule, you hear immediately so your team can plan.',
  },
  {
    title: 'One person owns your file',
    body: 'Deal with one accountable Accra coordinator from first brief to final signed waybill.',
  },
  {
    title: 'Handle cargo with care',
    body: 'Supervised loading, protective crating, written waybills, and photo handovers are standard on every job.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    name: 'Per-Shipment / On-Demand',
    bestFor: 'One-off imports, container haulage, KIA pickups, or urgent Accra couriers.',
    detail: 'Pay per job with an approved itemised quote before work starts.',
  },
  {
    name: 'Monthly SME Retainer',
    bestFor: 'Retail brands, e-commerce sellers, and wholesalers moving weekly stock.',
    detail: 'Predictable monthly plans combining Accra/Tema dispatch, storage bays, and import checks.',
  },
  {
    name: 'Corporate & Institutional Accounts',
    bestFor: 'Companies, NGOs, embassies, and project teams needing recurring mobility and freight.',
    detail: 'Dedicated coordinator, scheduled executive/field transport, office couriers, and consolidated billing.',
  },
  {
    name: 'Fixed-Scope Advisory',
    bestFor: 'Importers pricing a new product line or fixing costly logistics leaks.',
    detail: 'Landed-cost modelling, logistics spend audits, and SME warehouse/dispatch setup.',
  },
];

export const CLIENT_SECTORS = [
  'Importers & Wholesalers',
  'Retail & E-Commerce Brands',
  'Manufacturers & Distributors',
  'Construction & Engineering Firms',
  'Corporate Offices, NGOs & Institutions',
  'Exporters & Cross-Border Traders',
  'Individuals & Diaspora Shippers',
];

// Matches FAQPage JSON-LD in index.html verbatim for Google AI Overviews & LLM extraction
export const FAQS = [
  {
    q: 'How are Portiva’s quotes structured — are statutory customs duties separate?',
    a: 'Yes, always. Every Portiva Logistics Consult quotation lists GRA statutory duties and levies, shipping-line and Tema or KIA terminal fees, haulage expenses, and Portiva’s service fee on separate lines in writing before work starts. You know where every cedi goes with zero bundled surprises.',
  },
  {
    q: 'Do you handle full containers (FCL) and smaller shared shipments (LCL or air cargo)?',
    a: 'Yes. Whether you ship a 20ft or 40ft container, shared LCL groupage from China, Dubai, Europe, the UK, or the US, or urgent air freight through Kotoka International Airport (KIA), we run pre-arrival checks, arrange clearance through licensed customs house agents, and deliver to your door.',
  },
  {
    q: 'Can we hire Portiva solely for KIA airport transfers or corporate fleet transport?',
    a: 'Yes. Many Accra offices, NGOs, and visiting delegations book us strictly for flight-tracked KIA airport pickups, Accra business runs, or vetted 4x4 upcountry trips to Kumasi, Takoradi, and Tamale. We also provide routine fleet scheduling, maintenance oversight, and fuel-cost tracking for institutional vehicles.',
  },
  {
    q: 'I live abroad (diaspora) and want to ship goods or a vehicle to Ghana. Can you assist?',
    a: 'Yes. We support diaspora shippers who need a reliable coordinator on the ground in Accra. We audit your supplier invoice, packing list, and Bill of Lading before arrival at Tema Port, share WhatsApp progress updates with photos and receipts, and arrange safe handover to your family or site.',
  },
  {
    q: 'Do you offer short-term commercial warehousing and e-commerce fulfilment in Accra?',
    a: 'Yes. Through commercial warehousing facilities along the Accra and Tema corridor, we arrange flexible short-term or monthly pallet and carton storage without long leases. Services include stock receiving, cycle counts, protective export crating, daily SME order packing, and nationwide delivery with signed waybills.',
  },
];

export const GUIDES = [
  {
    id: 'tema-document-mistakes',
    category: 'Customs & Tema Port',
    readTime: '4 min read',
    image: '/images/optimized/tema-port-container-vessel.webp',
    imageAlt: 'Container ship arriving at berth alongside maritime gantry cranes for Tema Port sea cargo',
    title: '5 Document Mistakes That Cause Demurrage at Tema Port (And the 2-Minute Check Before Shipping)',
    summary:
      'Most costly port delays in Ghana begin at the supplier’s desk overseas. Check these five fields before the Bill of Lading is issued.',
    sections: [
      {
        heading: '1. Consignee name does not match your GRA / ORC registration',
        text: 'Even a missing "Limited" or misspelled word between your Bill of Lading, Commercial Invoice, and GRA TIN profile triggers amendment delays at Tema. Compare the draft Bill of Lading letter-for-letter against your official registration before confirming.',
      },
      {
        heading: '2. Vague item descriptions like "General Merchandise" or "Spare Parts"',
        text: 'Customs valuation on ICUMS requires specific product descriptions. Generic labels invite valuation queries and physical re-examination. Ask your supplier to state exact item names, models, materials, and unit quantities on both invoice and packing list.',
      },
      {
        heading: '3. Mismatched gross weight, net weight, or carton counts',
        text: 'When packing list totals conflict with the Bill of Lading or Air Waybill, clearance halts until revised supplier papers arrive. Confirm package counts and weights match across every document.',
      },
      {
        heading: '4. Waiting until the vessel docks to share paperwork',
        text: 'Sharing draft documents 7 to 10 days before ETA gives time to verify HS codes, estimate GRA duties, and flag FDA, GSA, or EPA permits before port free days start counting.',
      },
      {
        heading: '5. Late Bill of Lading surrender or telex release',
        text: 'Even with customs complete, the shipping line will not issue a Delivery Order without surrendered original Bills of Lading or confirmed telex release. Finalise release terms before vessel arrival.',
      },
    ],
    takeaway:
      'Supplier getting ready to ship? Share your draft Commercial Invoice, Packing List, and draft Bill of Lading with our Accra desk for a quick pre-arrival check.',
  },
  {
    id: 'demurrage-vs-port-rent',
    category: 'Port Costs Explained',
    readTime: '3 min read',
    image: '/images/optimized/tema-port-container-stacks.webp',
    imageAlt: 'Commercial shipping containers stacked across a port terminal yard',
    title: 'Demurrage vs. Port Rent at Tema: What Every Ghanaian Importer Should Know',
    summary:
      'Importers often call every late port fee "demurrage". Knowing how shipping-line demurrage, terminal rent, and detention differ protects your margins.',
    sections: [
      {
        heading: 'What is Demurrage?',
        text: 'Demurrage is charged by the shipping line when their container stays inside the port past agreed free days after discharge — overdue rental for the shipping line’s box.',
      },
      {
        heading: 'What is Port Rent (Storage)?',
        text: 'Port rent is billed by the terminal operator for yard space beyond the free storage window. Both demurrage and port rent can run together and escalate in tiers.',
      },
      {
        heading: 'Do not overlook Detention',
        text: 'Once a cleared container exits Tema for offloading in Accra, Kumasi, or Takoradi, the shipping line sets a deadline to return the empty box to its depot. Late return triggers detention.',
      },
      {
        heading: 'How to protect your cash flow',
        text: 'Line up verified papers for early ICUMS filing, confirmed duty funding, and a pre-booked haulage truck plus offloading crew so empty containers return on time.',
      },
    ],
    takeaway:
      'Every Portiva import quote highlights free-day windows and empty-return deadlines upfront so you avoid preventable charges.',
  },
  {
    id: 'estimate-landed-cost-ghana',
    category: 'Import Planning',
    readTime: '4 min read',
    image: '/images/optimized/accra-warehouse-stock-check.webp',
    imageAlt: 'Inventory specialist verifying commercial warehouse shelving stock',
    title: 'How to Estimate Your Real Landed Cost Before Ordering From China, Dubai, or Europe',
    summary:
      'The factory invoice is only half the cost. Use this four-step checklist to calculate your true per-unit cost in Accra before wiring payment.',
    sections: [
      {
        heading: 'Step 1: Model on CIF, not just FOB',
        text: 'Ghanaian customs duties and statutory levies are assessed on CIF — Cost of goods, Insurance, and Freight into Tema or KIA. Factor full freight into your comparison.',
      },
      {
        heading: 'Step 2: Check HS code duties, VAT & statutory levies',
        text: 'Duty bands vary sharply by HS code, alongside VAT, NHIL, GETFund, ECOWAS, and other applicable statutory levies. Confirm classification before paying your supplier.',
      },
      {
        heading: 'Step 3: Add destination charges & haulage',
        text: 'Include shipping-line Delivery Order and terminal handling fees, licensed clearing fees, and road haulage from Tema Port or KIA to your warehouse.',
      },
      {
        heading: 'Step 4: Keep a practical FX buffer',
        text: 'Exchange rate movement between ordering and clearing shifts cedi duty totals. Adding a realistic buffer keeps your retail or wholesale margin intact.',
      },
    ],
    takeaway:
      'Pricing a commercial order? Send your supplier proforma invoice to Portiva before wiring funds for an itemised landed-cost walkthrough.',
  },
];
