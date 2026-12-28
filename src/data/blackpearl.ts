/**
 * BLACKPEARL CARBON — Domain Content & Industrial Architecture Data
 * Parent Group: COCOCORE INDUSTRIES
 *
 * Strictly factual operational data without fabricated metrics,
 * certifications, lab figures, or unverified claims.
 */

export const BRAND = {
  name: "BLACKPEARL CARBON",
  parentCompany: "COCOCORE INDUSTRIES",
  tagline: "Turning Nature's Waste into Industrial Wealth.",
  summary:
    "Industrial coconut shell charcoal manufacturing — transforming discarded agricultural biomass into high-density carbon feedstock for manufacturers, wholesalers, and distributors.",
} as const;

export interface CollectionSource {
  code: string;
  title: string;
  category: string;
  description: string;
  procurementNote: string;
}

export const COLLECTION_SOURCES: CollectionSource[] = [
  {
    code: "SRC-01",
    title: "Scrap Shops",
    category: "Aggregated Shell Recovery",
    description:
      "Consistent recovery of post-consumption coconut shells gathered through local scrap aggregators and material yards.",
    procurementNote: "Scheduled pickup or yard drop-off",
  },
  {
    code: "SRC-02",
    title: "Coconut Waste Collection Areas",
    category: "Municipal & Market Recovery",
    description:
      "Direct diversion of discarded shell waste from regional collection points before environmental accumulation.",
    procurementNote: "Structured clearance arrangements",
  },
  {
    code: "SRC-03",
    title: "Coconut Oil Mills",
    category: "Industrial By-Product",
    description:
      "High-volume shell sourcing directly from oil extraction facilities seeking reliable, clean off-take partners.",
    procurementNote: "Continuous mill-gate collection",
  },
  {
    code: "SRC-04",
    title: "Copra Processing Units",
    category: "Primary Processing By-Product",
    description:
      "Dense, mature shell supply recovered directly from de-husking and copra drying operations.",
    procurementNote: "Bulk unit-level procurement",
  },
  {
    code: "SRC-05",
    title: "Local Coconut Suppliers",
    category: "Direct Farm & Trade Network",
    description:
      "Decentralized sourcing from regional coconut growers, traders, and shelling contractors.",
    procurementNote: "Flexible supplier terms",
  },
];

export const PROCUREMENT_MODELS = [
  {
    term: "Free Collection",
    detail: "Zero-cost waste clearance for mills and collection yards seeking clean shell removal.",
  },
  {
    term: "Direct Purchase",
    detail: "Structured per-load or per-weight acquisition for sorted, dry, supplier-delivered shells.",
  },
  {
    term: "Negotiated Contracts",
    detail: "Tailored volume, transport, and pricing agreements aligned with supplier operations.",
  },
] as const;

export interface ProcessStage {
  step: string;
  title: string;
  phase: "Intake" | "Thermal" | "Finishing" | "Logistics";
  description: string;
}

export const MANUFACTURING_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Collection & Weighing",
    phase: "Intake",
    description:
      "Incoming raw coconut shells from partner sources are received, logged, and weighed for batch traceability.",
  },
  {
    step: "02",
    title: "Cleaning & Sorting",
    phase: "Intake",
    description:
      "Husk fibers, soil, and foreign debris are separated so only dense, clean shell material enters production.",
  },
  {
    step: "03",
    title: "Drying",
    phase: "Intake",
    description:
      "Shells are conditioned to reduce excess surface moisture prior to thermal conversion.",
  },
  {
    step: "04",
    title: "Carbonization",
    phase: "Thermal",
    description:
      "Controlled thermal decomposition in an oxygen-restricted environment converts shell biomass into pure carbon.",
  },
  {
    step: "05",
    title: "Sealed Cooling",
    phase: "Thermal",
    description:
      "Hot charcoal is cooled inside sealed chambers without oxygen exposure to preserve structural density and prevent ash loss.",
  },
  {
    step: "06",
    title: "Grading & Screening",
    phase: "Finishing",
    description:
      "Carbonized shells are mechanically screened and separated by particle size and commercial grade.",
  },
  {
    step: "07",
    title: "Packaging",
    phase: "Finishing",
    description:
      "Finished charcoal is packed into industrial-grade bags and bulk sacks with clear batch identification.",
  },
  {
    step: "08",
    title: "Distribution",
    phase: "Logistics",
    description:
      "Dispatched from warehouse staging to industrial manufacturers, charcoal wholesalers, and regional distributors.",
  },
];

export interface ProductGrade {
  code: string;
  name: string;
  form: string;
  targetBuyers: string;
  description: string;
  handlingSpec: string;
}

export const PRODUCT_SHOWCASE: ProductGrade[] = [
  {
    code: "BP-LUMP",
    name: "Whole & Broken Shell Charcoal",
    form: "Natural Curved Shell Pieces",
    targetBuyers: "Activated Carbon Manufacturers & Industrial Furnaces",
    description:
      "Clean, dense coconut shell charcoal retaining the natural shell curvature after controlled carbonization and sealed cooling.",
    handlingSpec: "Screened to minimize fines and foreign matter",
  },
  {
    code: "BP-GRAN",
    name: "Screened Granular Charcoal",
    form: "Sized & Graded Fractions",
    targetBuyers: "Industrial Processors & Filtration Feedstock Buyers",
    description:
      "Mechanically graded fractions tailored for downstream industrial processing, thermal applications, and specialty manufacturing.",
    handlingSpec: "Uniform screening across designated mesh ranges",
  },
  {
    code: "BP-BULK",
    name: "Commercial Wholesale Supply",
    form: "Bagged & Bulk Dispatch",
    targetBuyers: "Charcoal Wholesalers & Regional Distributors",
    description:
      "Consistent commercial-grade coconut shell charcoal packaged for wholesale distribution, storage stability, and reliable transport.",
    handlingSpec: "Packed in reinforced industrial sacks",
  },
];

export const BUYER_SEGMENTS = [
  "Industrial Manufacturers",
  "Charcoal Wholesalers",
  "Regional & Export Distributors",
] as const;
