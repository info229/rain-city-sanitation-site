// Real job photos and proof points used across the service pages.
// Only real Rain City Sanitation job photos belong here: no stock or AI images,
// and nothing showing faces, license plates or house numbers.

export type BaPair = {
  id: string;
  caption: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  /** Landscape (4:3) photos. Portrait photos use the default 4:5 frame. */
  wide?: boolean;
};

export type JobPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export const baPairs = {
  carport: {
    id: "carport",
    caption: "Carport cleanout",
    before: "/img/slider-carport-before-1600.webp",
    after: "/img/slider-carport-after-1600.webp",
    beforeAlt: "Before: carport piled with furniture, a cabinet, boxes, bags and household junk",
    afterAlt: "After: the carport cleared and swept down to bare concrete",
    wide: true,
  },
  patio: {
    id: "patio",
    caption: "Patio debris removal",
    before: "/img/rcs-patio-before-1600.webp",
    after: "/img/rcs-patio-after-1600.webp",
    beforeAlt: "Before: back patio covered in broken brick, wood scraps and bags of debris",
    afterAlt: "After: the patio cleared down to bare concrete",
  },
  sideyard: {
    id: "sideyard",
    caption: "Side yard cleanup",
    before: "/img/rcs-sideyard-before-1600.webp",
    after: "/img/rcs-sideyard-after-1600.webp",
    beforeAlt: "Before: side yard piled with old lumber, plywood and bags of debris",
    afterAlt: "After: the side yard cleared",
  },
  garage: {
    id: "garage",
    caption: "Garage demo debris cleanout",
    before: "/img/rcs-garage-before.webp",
    after: "/img/rcs-garage-after.webp",
    beforeAlt: "Before: garage packed with insulation, drywall and demolition debris",
    afterAlt: "After: the garage cleared out",
  },
} satisfies Record<string, BaPair>;

export const jobPhotos = {
  stormBranches: {
    src: "/img/rcs-storm-branches-trailer-800.webp",
    alt: "Trailer loaded with mossy storm branches",
    caption: "Storm branches, loaded",
  },
  stormLogs: {
    src: "/img/rcs-storm-logs-trailer-800.webp",
    alt: "Trailer loaded with cut logs from a storm cleanup",
    caption: "Cut logs, hauled",
  },
  brushPile: {
    src: "/img/rcs-yard-brush-pile-800.webp",
    alt: "Yard brush pile waiting for pickup",
    caption: "Brush pile, before pickup",
  },
  yardLeaves: {
    src: "/img/rcs-yard-leaves-trailer-800.webp",
    alt: "Trailer loaded with yard leaves",
    caption: "Yard leaves, hauled",
  },
  truckWood: {
    src: "/img/rcs-truck-wood-1600.webp",
    alt: "Work truck loaded with scrap wood",
    caption: "Scrap wood, loaded",
  },
} satisfies Record<string, JobPhoto>;

export const googleRating = {
  score: "5.0",
  count: 84,
  url: "https://www.google.com/search?q=Rain+City+Sanitation+Kirkland+reviews",
};

export const waLicense = "RAINCCS762QG";
