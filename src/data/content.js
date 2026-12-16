// Centralised content & curated WebP media for Portiva Logistics Consult (Accra, Ghana)
// Update COMPANY_INFO placeholders with final office address, phone, and registration numbers before launch.

export const COMPANY_INFO = {
  name: 'Portiva Logistics Consult',
  shortName: 'Portiva',
  tagline: 'Clear process. Honest pricing. Goods handled properly from port to door.',
  location: 'Accra, Ghana',
  address: '[Insert Street Address], Accra, Ghana',
  digitalAddress: '[GA-XXX-XXXX]',
  phoneDisplay: '+233 XX XXX XXXX',
  whatsappNumber: '233000000000',
  email: 'info@portivalogistics.com',
  website: 'www.portivalogistics.com',
  canonicalBase: 'https://www.portivalogistics.com',
  orcNumber: '[Pending / Insert ORC Reg. No.]',
  graTin: '[Pending / Insert GRA TIN]',
  hoursWeekday: 'Mon – Fri: 8:00 AM – 5:30 PM',
  hoursSaturday: 'Sat: 9:00 AM – 2:00 PM',
  hoursNote: 'Scheduled Tema Port, KIA, and urgent operational dispatch available outside standard hours.',
};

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
      'Explore Portiva’s five core Ghana services: sea and air freight, pre-arrival ICUMS customs assistance, flexible Accra warehousing, nationwide haulage, corporate fleet management, and supply chain consulting.',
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
    title: 'About & Compliance Standards | Portiva Logistics Consult Accra',
    description:
      'How Portiva Logistics Consult operates in Accra in line with ORC, GRA ICUMS, and Ghana Shippers’ Authority guidelines, working with appropriately licensed partners.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Accra Logistics Desk | Portiva Logistics Consult Ghana',
    description:
      'Reach our Accra coordinator by WhatsApp, email, or structured quote builder for Tema Port clearance, KIA pickups, storage, and nationwide Ghana haulage.',
  },
};

export const HERO_SLIDES = [
  {
    id: 'tema-sea',
    label: 'Tema Port Sea Freight',
    location: 'TEMA PORT • MARITIME GATEWAY',
    image: '/images/optimized/hero-tema-port-maritime.webp',
    alt: 'Deep-water maritime gantry cranes and container terminal yard at golden hour serving Tema Port imports and exports',
    width: 1344,
    height: 756,
  },
  {
    id: 'kia-air',
    label: 'KIA Air Cargo',
    location: 'KOTOKA INT’L AIRPORT (KIA) • AIR FREIGHT',
    image: '/images/optimized/hero-kia-air-cargo.webp',
    alt: 'Wide-body cargo aircraft with ULD containers and palletised air freight staged on an international airport tarmac at dusk',
    width: 1152,
    height: 864,
  },
  {
    id: 'accra-fleet',
    label: 'Accra Corporate Fleet',
    location: 'ACCRA & UPCOUNTRY • EXECUTIVE MOBILITY',
    image: '/images/optimized/hero-accra-executive-fleet.webp',
    alt: 'Dark navy executive 4x4 SUV parked outside a modern corporate office building with palm trees in Accra, Ghana',
    width: 1152,
    height: 864,
  },
];

export const MARQUEE_ROUTES = [
  'TEMA PORT • FCL & LCL SEA FREIGHT',
  'KOTOKA INT’L AIRPORT (KIA) • AIR CARGO & TRANSFERS',
  'GREATER ACCRA • SAME-DAY COMMERCIAL COURIER',
  'ACCRA ↔ KUMASI • SCHEDULED CARGO HAULAGE',
  'TEMA ↔ TAKORADI • INDUSTRIAL & PROJECT CARGO',
  'NORTHERN CORRIDOR • TAMALE & NGO FIELD TRANSPORT',
  'CHINA • UK • USA • EUROPE • UAE → GHANA',
  'ECOWAS & AfCFTA EXPORT DOCUMENTATION',
];

export const SERVICES = [
  {
    id: 'freight',
    slug: 'freight-forwarding',
    code: '01',
    shortTitle: 'Freight & Haulage',
    badge: 'SEA • AIR • ROAD',
    heroHeadline: 'Sea, air and highway cargo',
    heroAccent: 'moved on schedule.',
    seoTitle: 'Freight Forwarding, Container Haulage & Courier in Ghana | Portiva Logistics',
    seoDescription:
      'FCL and LCL sea freight into Tema Port, priority air cargo via KIA, nationwide truck haulage to Kumasi, Takoradi and Tamale, plus same-day Accra courier.',
    image: '/images/optimized/ghana-highway-container-haulage.webp',
    heroImage: '/images/optimized/hero-tema-port-maritime.webp',
    imageAlt: 'Container haulage truck moving commercial freight along a sunlit Ghanaian highway corridor',
    stats: [
      { label: 'SEA & AIR GATEWAYS', value: 'Tema Port & KIA' },
      { label: 'ROAD COVERAGE', value: 'All 16 Regions' },
      { label: 'METRO COURIER', value: 'Same-Day Accra' },
    ],
    gallery: [
      {
        src: '/images/optimized/ghana-highway-container-haulage.webp',
        alt: 'Container haulage truck moving commercial freight along a Ghanaian highway',
        caption: 'Nationwide Container Haulage',
      },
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
    ],
    capabilities: [
      {
        tag: '01 / INTERNATIONAL LANES',
        title: 'Sea & Air Freight Into Ghana',
        detail: '20ft/40ft FCL, shared LCL groupage, and priority KIA air cargo from China, Europe, UK, US, and UAE.',
        image: '/images/optimized/tema-port-container-vessel.webp',
      },
      {
        tag: '02 / REGIONAL CORRIDORS',
        title: 'Nationwide Heavy & Box Haulage',
        detail: 'Tracked container and flatbed dispatch from Tema straight to Kumasi, Takoradi, Tamale, and regional depots.',
        image: '/images/optimized/tema-nationwide-haulage-trucks.webp',
      },
      {
        tag: '03 / GREATER ACCRA METRO',
        title: 'Same-Day Commercial Courier',
        detail: 'Scheduled van and parcel runs across Spintex, Osu, Tema, and East Legon with signed waybills and photos.',
        image: '/images/optimized/accra-commercial-van-loading.webp',
      },
    ],
    workflow: [
      { step: '01', title: 'Lane & Mode Lock', note: 'Confirm FCL, LCL, air, or truck capacity and transit dates upfront.' },
      { step: '02', title: 'Itemised Cedi Quote', note: 'Freight, terminal fees, haulage, and Portiva fee listed separately.' },
      { step: '03', title: 'Live Transit Check-Ins', note: 'WhatsApp milestones at loading, vessel/flight arrival, and highway dispatch.' },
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
    badge: 'ICUMS • PRE-ARRIVAL',
    heroHeadline: 'Fix paperwork before arrival,',
    heroAccent: 'never at Tema Port.',
    seoTitle: 'Tema Port & KIA Customs Clearance Assistance (ICUMS) | Portiva Logistics',
    seoDescription:
      'Pre-arrival commercial invoice, HS code, and ICUMS verification 7–10 days before ETA, with clearance executed through licensed customs house agents.',
    image: '/images/optimized/tema-customs-yard-officer.webp',
    heroImage: '/images/optimized/tema-port-quay-operations.webp',
    imageAlt: 'Logistics operations officer with radio and laptop verifying container records in a port yard',
    stats: [
      { label: 'AUDIT WINDOW', value: '7–10 Days Pre-ETA' },
      { label: 'FILING PROTOCOL', value: 'GRA ICUMS Aligned' },
      { label: 'QUOTE MODEL', value: 'Duties Separated' },
    ],
    gallery: [
      {
        src: '/images/optimized/tema-customs-yard-officer.webp',
        alt: 'Logistics operations officer with radio and laptop verifying container records in a port yard',
        caption: 'Pre-Arrival ICUMS Audit',
      },
      {
        src: '/images/optimized/tema-port-yard-coordinator.webp',
        alt: 'Port operations coordinator checking container release details on a laptop beside a reach stacker',
        caption: 'Tema Terminal Coordination',
      },
      {
        src: '/images/optimized/accra-customs-desk-support.webp',
        alt: 'Accra customs support coordinator assisting importers with pre-arrival document checks',
        caption: 'Dedicated Accra Clearing Desk',
      },
    ],
    capabilities: [
      {
        tag: '01 / PRE-ARRIVAL AUDIT',
        title: 'Invoice, BL & Permit Verification',
        detail: 'We check consignee names, weights, descriptions, and FDA/GSA/EPA permits before the ship docks.',
        image: '/images/optimized/accra-customs-desk-support.webp',
      },
      {
        tag: '02 / LICENSED ICUMS FILING',
        title: 'Authorised Clearing Execution',
        detail: 'Clearance runs strictly through appropriately licensed customs house agents under GRA procedures.',
        image: '/images/optimized/tema-customs-yard-officer.webp',
      },
      {
        tag: '03 / DEMURRAGE DEFENCE',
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
    badge: 'STORAGE • CRATING • SME',
    heroHeadline: 'Flexible Accra storage',
    heroAccent: 'without heavy leases.',
    seoTitle: 'Commercial Warehousing, Export Crating & SME Fulfilment Accra | Portiva',
    seoDescription:
      'Short-term and monthly pallet or carton storage along the Accra–Tema corridor, inventory cycle counts, protective export crating, and daily SME order dispatch.',
    image: '/images/optimized/accra-commercial-warehouse.webp',
    heroImage: '/images/optimized/accra-commercial-warehouse.webp',
    imageAlt: 'Modern commercial warehouse in the Accra-Tema corridor with palletised cargo racks and wooden export crates',
    stats: [
      { label: 'CORRIDOR', value: 'Accra & Tema Bays' },
      { label: 'TERMS', value: 'Short-Term & Monthly' },
      { label: 'DISPATCH', value: 'Daily Order Packing' },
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
        tag: '01 / FLEXIBLE STORAGE',
        title: 'Commercial Pallet & Carton Bays',
        detail: 'Hold seasonal overflow or wholesale imports along the Accra–Tema corridor without multi-year leases.',
        image: '/images/optimized/accra-commercial-warehouse.webp',
      },
      {
        tag: '02 / STOCK VISIBILITY',
        title: 'Devanning & Cycle Counts',
        detail: 'Supervised container offloading, bin labelling, and scheduled stock reports you can reconcile easily.',
        image: '/images/optimized/accra-warehouse-inventory-audit.webp',
      },
      {
        tag: '03 / CRATING & FULFILMENT',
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
    badge: 'KIA TRANSFERS • 4X4 FLEET',
    heroHeadline: 'Executive and field mobility',
    heroAccent: 'that runs on time.',
    seoTitle: 'Corporate Fleet Management & KIA Airport Transfers Accra | Portiva Logistics',
    seoDescription:
      'Flight-tracked KIA executive pickups, Accra business runs, vetted 4x4 upcountry NGO and project vehicles, plus institutional fleet maintenance oversight.',
    image: '/images/optimized/accra-executive-suv-fleet.webp',
    heroImage: '/images/optimized/hero-accra-executive-fleet.webp',
    imageAlt: 'Lineup of black and bronze Toyota Land Cruiser executive 4x4 SUVs ready for corporate dispatch in Accra',
    stats: [
      { label: 'AIRPORT DESK', value: '24/7 Flight-Tracked KIA' },
      { label: 'FIELD FLEET', value: 'Vetted 4x4 & Saloons' },
      { label: 'OVERSIGHT', value: 'Fuel & Maintenance Logs' },
    ],
    gallery: [
      {
        src: '/images/optimized/accra-executive-suv-fleet.webp',
        alt: 'Lineup of executive Toyota Land Cruiser 4x4 SUVs ready for Accra and upcountry dispatch',
        caption: 'Executive & NGO 4x4 Fleet',
      },
      {
        src: '/images/optimized/hero-accra-executive-fleet.webp',
        alt: 'Dark navy executive SUV parked outside a contemporary Accra office complex',
        caption: 'Flight-Tracked KIA Transfers',
      },
      {
        src: '/images/optimized/accra-commercial-van-fleet.webp',
        alt: 'Row of white commercial vans staged at a distribution depot',
        caption: 'Institutional Fleet Management',
      },
    ],
    capabilities: [
      {
        tag: '01 / AIRPORT & VIP',
        title: 'Flight-Tracked KIA Transfers',
        detail: 'Punctual tarmac-to-hotel pickups for visiting executives, boards, embassies, and conference guests.',
        image: '/images/optimized/hero-accra-executive-fleet.webp',
      },
      {
        tag: '02 / UPCOUNTRY DEPLOYMENTS',
        title: 'Vetted 4x4 Project & NGO Runs',
        detail: 'Experienced corridor drivers and clean 4x4s for multi-day site trips to Kumasi, Takoradi, and Tamale.',
        image: '/images/optimized/accra-executive-suv-fleet.webp',
      },
      {
        tag: '03 / INSTITUTIONAL FLEETS',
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
    badge: 'LANDED COST • ADVISORY',
    heroHeadline: 'Know your real unit margin',
    heroAccent: 'before wiring payment.',
    seoTitle: 'Logistics & Import Landed-Cost Consulting in Ghana | Portiva Logistics',
    seoDescription:
      'Pre-import landed-cost modelling, logistics spend audits, SME dispatch workflow setup, and vendor vetting for Ghanaian importers and distributors.',
    image: '/images/optimized/accra-supply-chain-audit.webp',
    heroImage: '/images/optimized/tema-port-aerial-berth.webp',
    imageAlt: 'Supply chain consultant inspecting organised commercial warehouse shelving aisles in Accra',
    stats: [
      { label: 'TIMING', value: 'Pre-Order CIF Modelling' },
      { label: 'AUDIT SCOPE', value: 'Port, Duty & Haulage' },
      { label: 'DELIVERABLE', value: 'Unit-Margin Clarity' },
    ],
    gallery: [
      {
        src: '/images/optimized/accra-supply-chain-audit.webp',
        alt: 'Supply chain consultant inspecting organised commercial warehouse shelving aisles',
        caption: 'Warehouse & Spend Audits',
      },
      {
        src: '/images/optimized/tema-port-aerial-berth.webp',
        alt: 'Aerial view of container vessel discharge and terminal yard logistics',
        caption: 'Pre-Import Landed-Cost Modelling',
      },
      {
        src: '/images/optimized/accra-freight-coordinator.webp',
        alt: 'Logistics coordinator reviewing container routing on a tablet in a shipping yard',
        caption: 'Route & Vendor Vetting',
      },
    ],
    capabilities: [
      {
        tag: '01 / PRE-ORDER MODELLING',
        title: 'Unit Landed-Cost Breakdown',
        detail: 'Calculate CIF, HS duty bands, levies, port handling, haulage, and FX buffer before paying suppliers.',
        image: '/images/optimized/tema-port-aerial-berth.webp',
      },
      {
        tag: '02 / LEAKAGE AUDITS',
        title: 'Port & Transport Spend Review',
        detail: 'Pinpoint recurring demurrage, inflated local charges, and inefficient haulage routes.',
        image: '/images/optimized/accra-supply-chain-audit.webp',
      },
      {
        tag: '03 / SME OPERATIONS',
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
  'Delivery & Haulage',
  'Corporate Fleet',
  'Customs',
];

export const OPERATIONS_GALLERY = [
  {
    id: 'gal-port-vessel',
    category: 'Port & Sea',
    quoteType: 'freight',
    span: 'wide',
    location: 'Tema Maritime Corridor',
    title: 'FCL & LCL Vessel Arrival Coordination',
    caption: 'Early manifest and Bill of Lading checks timed before vessel berth at Tema.',
    src: '/images/optimized/tema-port-container-vessel.webp',
    alt: 'Container ship guided by tugboats into port berth alongside yellow gantry cranes for Ghana sea freight',
  },
  {
    id: 'gal-air-nose',
    category: 'Air Cargo',
    quoteType: 'freight',
    span: 'tall',
    location: 'KIA Air Freight',
    title: 'Priority Wide-Body Air Cargo',
    caption: 'Netted palletised air freight staged for rapid turnaround and release.',
    src: '/images/optimized/kia-freighter-nose-loading.webp',
    alt: 'Wide-body freighter aircraft with open nose door loading netted air cargo pallets',
  },
  {
    id: 'gal-warehouse-main',
    category: 'Warehousing',
    quoteType: 'warehousing',
    span: 'normal',
    location: 'Accra – Tema Corridor',
    title: 'High-Bay Palletised Storage',
    caption: 'Clean commercial storage racks and wooden export crates without multi-year leases.',
    src: '/images/optimized/accra-commercial-warehouse.webp',
    alt: 'Clean modern Accra commercial warehouse with shrink-wrapped palletised goods and wooden crates',
  },
  {
    id: 'gal-fleet-suvs',
    category: 'Corporate Fleet',
    quoteType: 'fleet',
    span: 'normal',
    location: 'Accra & Upcountry',
    title: 'Executive & NGO 4x4 Fleet',
    caption: 'Well-maintained Land Cruiser 4x4s with vetted drivers for KIA and field visits.',
    src: '/images/optimized/accra-executive-suv-fleet.webp',
    alt: 'Lineup of black and bronze Toyota Land Cruiser executive 4x4 SUVs ready for dispatch in Accra',
  },
  {
    id: 'gal-customs-officer',
    category: 'Customs',
    quoteType: 'customs',
    span: 'normal',
    location: 'Tema Container Yard',
    title: 'On-Ground ICUMS & Yard Verification',
    caption: 'Coordinating inspections and release documentation directly at the terminal.',
    src: '/images/optimized/tema-customs-yard-officer.webp',
    objectPosition: 'center 18%',
    alt: 'Ghanaian port operations officer with radio and laptop conducting container verification',
  },
  {
    id: 'gal-haulage-highway',
    category: 'Delivery & Haulage',
    quoteType: 'freight',
    span: 'wide',
    location: 'Accra ↔ Kumasi • Takoradi • Tamale',
    title: 'Nationwide Container Haulage',
    caption: 'Vetted heavy trucks moving cleared containers from Tema straight to regional depots.',
    src: '/images/optimized/ghana-highway-container-haulage.webp',
    alt: 'Container haulage truck transporting commercial cargo along a Ghanaian highway at dusk',
  },
  {
    id: 'gal-port-aerial',
    category: 'Port & Sea',
    quoteType: 'freight',
    span: 'normal',
    location: 'Deep-Water Berth',
    title: 'Quayside Container Discharge',
    caption: 'Tracking discharge milestones so haulage trucks arrive inside free days.',
    src: '/images/optimized/tema-port-aerial-berth.webp',
    alt: 'Top-down aerial view of a container ship berthed under twin orange gantry cranes',
  },
  {
    id: 'gal-warehouse-audit',
    category: 'Warehousing',
    quoteType: 'warehousing',
    span: 'normal',
    location: 'Spintex & Tema Storage',
    title: 'Digital Stock & Cycle Counts',
    caption: 'Clear bin records and scheduled stock counts for wholesale and e-commerce clients.',
    src: '/images/optimized/accra-warehouse-inventory-audit.webp',
    objectPosition: 'center 20%',
    alt: 'Two warehouse supervisors checking digital inventory on a tablet beside pallet racking',
  },
  {
    id: 'gal-delivery-van',
    category: 'Delivery & Haulage',
    quoteType: 'freight',
    span: 'normal',
    location: 'Greater Accra Metro',
    title: 'Same-Day Commercial Van Dispatch',
    caption: 'Organised van loading for B2B stock runs across Osu, Spintex, and East Legon.',
    src: '/images/optimized/accra-commercial-van-loading.webp',
    objectPosition: 'center 24%',
    alt: 'Delivery specialist loading commercial cartons cleanly into a white dispatch van',
  },
  {
    id: 'gal-air-carts',
    category: 'Air Cargo',
    quoteType: 'customs',
    span: 'normal',
    location: 'KIA Cargo Apron',
    title: 'Time-Sensitive Spares & Samples',
    caption: 'Fast airway-bill review and tarmac-to-office courier delivery in Accra.',
    src: '/images/optimized/kia-air-cargo-tarmac-carts.webp',
    alt: 'Sealed air freight cartons staged on tarmac dollies beside an aircraft wing at golden hour',
  },
  {
    id: 'gal-customs-coordinator',
    category: 'Customs',
    quoteType: 'customs',
    span: 'normal',
    location: 'Tema & Accra Corridor',
    title: 'Single-Point Field Coordinator',
    caption: 'Real-time WhatsApp updates during terminal exams, release, and gate-out.',
    src: '/images/optimized/accra-freight-coordinator.webp',
    objectPosition: 'center 18%',
    alt: 'Freight coordinator in high-visibility vest on a phone call with tablet in a container corridor',
  },
  {
    id: 'gal-warehouse-pack',
    category: 'Warehousing',
    quoteType: 'warehousing',
    span: 'normal',
    location: 'Export Packaging Bay',
    title: 'Dimensioning & Protective Crating',
    caption: 'Exact carton checks, shrink-wrapping, and crating before export or upcountry haulage.',
    src: '/images/optimized/accra-export-packaging-measurement.webp',
    alt: 'Warehouse handler measuring a shrink-wrapped export carton beside a loading bay truck',
  },
  {
    id: 'gal-haulage-fleet',
    category: 'Delivery & Haulage',
    quoteType: 'freight',
    span: 'normal',
    location: 'Heavy Haulage Staging',
    title: 'Scheduled Long-Haul Tractors',
    caption: 'Partnered heavy haulage capacity for multi-container and project cargo.',
    src: '/images/optimized/tema-nationwide-haulage-trucks.webp',
    alt: 'Lineup of heavy long-haul semi trucks parked at a commercial logistics depot',
  },
  {
    id: 'gal-fleet-vans',
    category: 'Corporate Fleet',
    quoteType: 'fleet',
    span: 'normal',
    location: 'Corporate Distribution',
    title: 'Dedicated Commercial Van Fleet',
    caption: 'Routine maintenance tracking and scheduled fleet dispatch for institutional clients.',
    src: '/images/optimized/accra-commercial-van-fleet.webp',
    alt: 'Fleet of white commercial delivery vans parked outside a modern glass office facility',
  },
  {
    id: 'gal-port-stacks',
    category: 'Port & Sea',
    quoteType: 'customs',
    span: 'normal',
    location: 'Container Terminal Yard',
    title: 'Empty Return & Detention Control',
    caption: 'Pre-booked trucks and offloading crews keep empty container returns inside deadline.',
    src: '/images/optimized/tema-port-container-stacks.webp',
    alt: 'Dense commercial stacks of 20ft and 40ft shipping containers at a maritime terminal',
  },
  {
    id: 'gal-customs-inspect',
    category: 'Customs',
    quoteType: 'customs',
    span: 'normal',
    location: 'Terminal Bay Oversight',
    title: 'Supervised Loading & Inspection',
    caption: 'Direct oversight during physical checks and seal verification at Tema.',
    src: '/images/optimized/tema-container-inspection.webp',
    objectPosition: 'center 20%',
    alt: 'Port supervisor in yellow hard hat and safety glasses inspecting container loading bay',
  },
  {
    id: 'gal-air-loader',
    category: 'Air Cargo',
    quoteType: 'freight',
    span: 'normal',
    location: 'International Air Lanes',
    title: 'Wide-Body Hold Loading',
    caption: 'Outbound Ghanaian exports and inbound priority freight handled via vetted air lanes.',
    src: '/images/optimized/kia-air-cargo-loader.webp',
    alt: 'Hydraulic scissor-lift loader positioning wrapped air freight pallets into an aircraft cargo hold',
  },
  {
    id: 'gal-fulfilment-courier',
    category: 'Delivery & Haulage',
    quoteType: 'warehousing',
    span: 'normal',
    location: 'Accra Order Fulfilment',
    title: 'Verified Doorstep Handover',
    caption: 'Sealed commercial parcels dispatched daily with signed delivery confirmation.',
    src: '/images/optimized/accra-order-fulfilment-dispatch.webp',
    objectPosition: 'center 18%',
    alt: 'Order fulfilment coordinator holding a sealed commercial parcel in front of an Accra dispatch van',
  },
];

export const GHANA_HUBS = [
  {
    id: 'tema',
    name: 'Tema Port',
    shortName: 'Tema Port',
    region: 'Maritime Gateway',
    coords: '5.6698° N, 0.0166° E',
    x: 68,
    y: 78,
    tag: 'PRIMARY SEA PORT',
    quoteType: 'customs',
    transit: 'Free-day protection • 7–10 days pre-ETA',
    headline: 'Sea freight clearance, container haulage & demurrage control.',
    description:
      'We audit your Bill of Lading, invoice, and packing list before vessel arrival, arrange licensed ICUMS clearance, and book container haulage.',
    capabilities: [
      '20ft & 40ft FCL clearance and haulage',
      'Shared LCL groupage release',
      'Pre-arrival document & HS code audit',
      'Empty container return scheduling',
    ],
    window: 'Pre-arrival checks 7–10 days before ETA',
  },
  {
    id: 'kia',
    name: 'Kotoka Airport (KIA)',
    shortName: 'KIA Air Hub',
    region: 'Air Cargo & Executive Hub',
    coords: '5.6052° N, 0.1668° W',
    x: 60,
    y: 80,
    tag: 'AIR CARGO & VIP MOBILITY',
    quoteType: 'fleet',
    transit: 'Priority release • 24/7 flight-tracked pickups',
    headline: 'Priority air cargo release and flight-tracked executive pickups.',
    description:
      'Built for urgent spares, samples, and visiting delegations — pairing fast AWB release assistance with punctual KIA airport transfers.',
    capabilities: [
      'Air cargo release & same-day Accra delivery',
      'Flight-tracked executive & NGO pickups',
      'Delegation and conference transport',
      'Outbound air export crating & paperwork',
    ],
    window: 'Scheduled 24/7 flight-tracked pickups',
  },
  {
    id: 'accra',
    name: 'Accra Metro & Spintex',
    shortName: 'Accra HQ',
    region: 'HQ & Fulfilment Corridor',
    coords: '5.6037° N, 0.1870° W',
    x: 55,
    y: 83,
    tag: 'METRO OPS & WAREHOUSING',
    quoteType: 'warehousing',
    transit: 'Same-day commercial courier • 2–4 hr metro runs',
    headline: 'Same-day commercial dispatch, flexible storage & SME fulfilment.',
    description:
      'Covering Airport Residential, Osu, Cantonments, East Legon, Spintex, and Tema Motorway with structured courier runs and flexible storage bays.',
    capabilities: [
      'Same-day Greater Accra commercial courier',
      'Short- and medium-term storage bays',
      'E-commerce packing & photo delivery proof',
      'Corporate fleet scheduling & oversight',
    ],
    window: 'Same-day dispatch across Greater Accra',
  },
  {
    id: 'kumasi',
    name: 'Kumasi',
    shortName: 'Kumasi',
    region: 'Ashanti Commercial Hub',
    coords: '6.6885° N, 1.6244° W',
    x: 42,
    y: 59,
    tag: 'MIDDLE-BELT CORRIDOR',
    quoteType: 'freight',
    transit: 'Accra / Tema → Kumasi • Next-day highway runs',
    headline: 'Direct Tema-to-Kumasi container & wholesale stock haulage.',
    description:
      'Vetted flatbed and box trucks moving containers and wholesale stock along the Accra–Kumasi highway with live WhatsApp milestones.',
    capabilities: [
      'Full container & consolidated bulk haulage',
      'Wholesale depot redistribution from Tema',
      'Vetted corporate upcountry travel',
      'Signed waybills & delivery photos',
    ],
    window: 'Next-day & weekly scheduled runs',
  },
  {
    id: 'takoradi',
    name: 'Takoradi',
    shortName: 'Takoradi',
    region: 'Western Industrial Corridor',
    coords: '4.8845° N, 1.7554° W',
    x: 24,
    y: 88,
    tag: 'INDUSTRIAL & PORT LINK',
    quoteType: 'freight',
    transit: 'Accra / Tema → Takoradi • Scheduled heavy runs',
    headline: 'Industrial equipment haulage & Western Region project transport.',
    description:
      'Moving machinery, spares, and site teams between Accra, Tema, and Takoradi for engineering contractors and marine-sector suppliers.',
    capabilities: [
      'Project materials & machinery haulage',
      'Protective wooden export crating',
      '4x4 field & executive site vehicles',
      'Multi-day institutional travel support',
    ],
    window: 'Dedicated & scheduled corridor runs',
  },
  {
    id: 'tamale',
    name: 'Tamale',
    shortName: 'Tamale',
    region: 'Northern & ECOWAS Link',
    coords: '9.4034° N, 0.8424° W',
    x: 51,
    y: 25,
    tag: 'NORTHERN & NGO CORRIDOR',
    quoteType: 'fleet',
    transit: 'Northern highway • Scheduled project & NGO runs',
    headline: 'Long-haul project cargo and dependable NGO field transport.',
    description:
      'Structured northern-corridor haulage and experienced upcountry drivers for NGOs, agri-businesses, and cross-border West African supply chains.',
    capabilities: [
      'NGO & donor project supply delivery',
      'Vetted 4x4 field vehicles & drivers',
      'Long-haul bulk cargo with check-ins',
      'ECOWAS cross-border paperwork guidance',
    ],
    window: 'Scheduled long-haul & field deployments',
  },
];

export const PORT_TO_DOOR_STAGES = [
  {
    step: '01',
    timing: 'T−10 TO T−7 DAYS BEFORE ETA',
    label: 'Paperwork Audited Before Arrival',
    title: 'Fix mistakes on paper, never at Tema.',
    body: 'Before your vessel docks or flight lands, our Accra desk audits your Commercial Invoice, Packing List, HS codes, and consignee match against ORC and GRA TIN records.',
    proof: 'Catches valuation queries and Bill of Lading amendments before free days start.',
    image: '/images/optimized/tema-customs-yard-officer.webp',
    alt: 'Port operations officer reviewing container records with radio and laptop at terminal',
    objectPosition: 'center 20%',
  },
  {
    step: '02',
    timing: 'BEFORE ANY WORK STARTS',
    label: 'Itemised Cedi Breakdown',
    title: 'Every cedi separated in plain sight.',
    body: 'You approve one clear written quotation separating GRA statutory duties, shipping-line and port terminal fees, haulage expenses, and Portiva’s own service fee.',
    proof: 'Zero bundled charges and zero Friday afternoon surprises.',
    image: '/images/optimized/tema-port-aerial-berth.webp',
    alt: 'Aerial view of container ship unloading beneath orange gantry cranes at maritime berth',
    objectPosition: 'center center',
  },
  {
    step: '03',
    timing: 'CLEARANCE & CORRIDOR DISPATCH',
    label: 'Licensed Clearing & Tracked Haulage',
    title: 'Clear at Tema or KIA. Roll out on time.',
    body: 'Clearance runs through appropriately licensed customs house agents under ICUMS, handed straight onto vetted trucks or Accra vans with WhatsApp milestone updates.',
    proof: 'Empty container return windows booked early to avoid detention.',
    image: '/images/optimized/ghana-highway-container-haulage.webp',
    alt: 'Commercial container haulage truck moving freight along a sunlit Ghanaian highway',
    objectPosition: 'center center',
  },
  {
    step: '04',
    timing: 'DOORSTEP & ACCOUNTS CLOSEOUT',
    label: 'Signed Waybill & Clean Receipts',
    title: 'Delivered properly. Ready for accounts.',
    body: 'Whether unloading in Spintex, Kumasi, Takoradi, or Tamale, your consignment closes out with signed waybills, delivery photos, and statutory receipts filed cleanly.',
    proof: 'One accountable Accra coordinator from first brief to final handover.',
    image: '/images/optimized/accra-warehouse-inventory-audit.webp',
    alt: 'Warehouse operations team checking digital inventory records beside stocked pallet racks',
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

export const PAIN_POINTS = [
  {
    tag: 'PRE-ARRIVAL DISCIPLINE',
    title: 'Catch errors before the ship docks',
    body: 'We audit invoices, HS codes, and Bills of Lading early so ICUMS clearing moves cleanly without avoidable demurrage.',
  },
  {
    tag: 'ITEMISED CEDI FIGURES',
    title: 'Zero surprise Friday port bills',
    body: 'GRA duties, terminal charges, haulage, and Portiva’s own fee sit on separate lines in writing before work begins.',
  },
  {
    tag: 'ONE COORDINATOR',
    title: 'Updates without ten follow-up calls',
    body: 'One Accra coordinator owns your file from port to door and alerts you immediately if port exams shift a date.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Paper Audit',
    detail: 'Share shipment specs or draft papers on WhatsApp or our quote tool. We flag missing items upfront.',
  },
  {
    step: '02',
    title: 'Itemised Quote',
    detail: 'Get a written breakdown separating GRA duties, port charges, haulage, and Portiva’s service fee.',
  },
  {
    step: '03',
    title: 'Live Milestones',
    detail: 'We execute through vetted licensed channels and message you at arrival, release, loading, and dispatch.',
  },
  {
    step: '04',
    title: 'Signed Closeout',
    detail: 'Goods arrive with signed waybills, delivery photos, and clean receipts ready for your accounts team.',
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
    category: 'CUSTOMS & TEMA PORT',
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
    category: 'PORT COSTS EXPLAINED',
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
    category: 'IMPORT PLANNING',
    readTime: '4 min read',
    image: '/images/optimized/accra-supply-chain-audit.webp',
    imageAlt: 'Supply chain advisor walking through organised commercial warehouse shelving',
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
