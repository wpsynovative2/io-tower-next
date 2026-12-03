/**
 * Single source of truth for I/O Tower site content.
 * Copy, numbers and media paths mirror the original site exactly.
 */

export const INTERESTS = ["Full Floor", "Site Visit"] as const;
export type Interest = (typeof INTERESTS)[number];

export const DISCLAIMER = "Images for representational purposes only";

export const media = {
  film: "/videos/io-tower-background-film.mp4",
  poster: "/images/io-tower-dusk-elevation.jpeg",
  towerDusk: { src: "/images/io-tower-dusk-elevation.jpeg", width: 1123, height: 1280 },
  towerDay: { src: "/images/io-tower-day-elevation.jpeg", width: 1124, height: 1280 },
  arrival: { src: "/images/io-landscaped-arrival.jpeg", width: 1280, height: 853 },
  rooftopDusk: { src: "/images/gallery/io-rooftop-dusk.jpeg", width: 1280, height: 851 },
  pergola: { src: "/images/gallery/io-rooftop-pergola.jpeg", width: 1280, height: 853 },
  garden: { src: "/images/gallery/io-rooftop-garden.jpeg", width: 1280, height: 853 },
  interior1: { src: "/images/interiors/office-interior-1.webp", width: 1672, height: 941 },
  interior2: { src: "/images/interiors/office-interior-2.webp", width: 1672, height: 941 },
  interior3: { src: "/images/interiors/office-interior-3.webp", width: 1672, height: 941 },
  interior4: { src: "/images/interiors/office-interior-4.webp", width: 1672, height: 941 },
  interior5: { src: "/images/interiors/office-interior-5.webp", width: 1672, height: 941 },
  planOption1: { src: "/images/plans/plan-combined-option-1.jpg", width: 2008, height: 1928 },
  planOption2: { src: "/images/plans/plan-combined-option-2.jpg", width: 2008, height: 1928 },
} as const;

export type ImageAsset = { src: string; width: number; height: number };

const COORDS = "19.1481061%2C72.8484808";

export const site = {
  name: "I/O Tower",
  developer: "Pranav Constructions (PCPL)",
  address: "Near Ram Mandir Station, Somanigram, Goregaon, Mumbai 400104",
  phoneDisplay: "+91 86556 82293",
  phoneHref: "tel:+918655682293",
  whatsappNumber: "918655682293",
  whatsappMessage:
    "Hi, I’d like more information about a 4,700 sq. ft. full-floor office at I/O Tower.",
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${COORDS}`,
  geo: { latitude: 19.1481061, longitude: 72.8484808 },
  rera: { number: "PC1181012601793", url: "https://maharera.mahaonline.gov.in" },
  brochure: {
    url: "/docs/IO-Tower-IO-Residences-Brochure.pdf",
    label: "I/O Tower & I/O Residences Brochure",
  },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "offices", label: "Office Spaces" },
    { id: "floor-plans", label: "Floor Plans" },
    { id: "location", label: "Location" },
    { id: "enquire", label: "Enquire" },
  ],
  hero: {
    headline: "I/O TOWER",
    strapline: "Business. In a new dimension.",
    location: "Oshiwara District Centre / Mumbai",
    copy: "4,700 sq. ft. RERA carpet area. One office per floor. A dedicated business address in Mumbai’s evolving commercial district.",
    telemetry: "ARCHITECTURAL TELEMETRY",
    coordinates: "19.1481° N / 72.8485° E",
    elevationLabel: "COMMERCIAL ELEVATION",
    elevationMarkers: ["FULL FLOOR", "ONE OFFICE", "ARRIVAL"],
    arrival: "DEDICATED COMMERCIAL LOBBY",
  },
  film: {
    label: "I/O TOWER / CINEMATIC STUDY",
    title: "Architecture in motion.",
    backdropLabel: "I/O Tower booking atmosphere",
  },
  architecture: {
    heading: "An address. At every level.",
    label: "Elevation / commercial stack",
    note: "Schematic commercial stack — not a floor-number or building-height schedule.",
    plates: [
      {
        id: "full",
        label: "Full-floor ownership",
        area: "4,700",
        unit: "sq. ft. RERA carpet",
        detail:
          "One office per floor. Two full-floor layout options. A complete commercial address, on your terms.",
        interest: "Full Floor",
        planIndex: 0,
      },
      {
        id: "arrival",
        label: "Commercial arrival",
        area: "Lobby",
        unit: "Dedicated commercial arrival",
        detail:
          "Dedicated commercial entrance and lobby, with basement parking for the commercial component.",
        interest: "Site Visit",
        planIndex: 0,
      },
    ] satisfies readonly {
      id: string;
      label: string;
      area: string;
      unit: string;
      detail: string;
      interest: Interest;
      planIndex: number;
    }[],
    cta: "Explore this layout",
    arrivalCta: "Explore office layouts",
  },
  scanner: {
    label: "COMMERCIAL PLAN / SCANNER",
    source: "SOURCE / OFFICIAL PROJECT BROCHURE",
    specs: [
      { value: "06", label: "Passenger lifts" },
      { value: "01", label: "Fireman lift" },
      { value: "02", label: "Full-floor layout options" },
      { value: "01", label: "Office per floor" },
    ],
    zoomLabel: "PLAN MAGNIFICATION",
  },
  enquiry: {
    label: "PRIVATE VIEWING / BOOKING CONSOLE",
    dispatch: "Submit Enquiry",
    ready: "DIRECT TO PCPL",
    quickSelect: "Select your interest",
  },
  headings: {
    offices: "Your space. Your scale.",
    plans: "Precision, on every floor.",
    gallery: "A different perspective.",
    enquiry: "Make your next move.",
  },
  facts: [
    { value: "4,700", unit: "sq. ft.", label: "Full-floor RERA carpet area" },
    { value: "1", unit: "office", label: "Per commercial floor" },
    { value: "2", unit: "layouts", label: "Full-floor options" },
    { value: "6 + 1", unit: "lifts", label: "6 passenger lifts and 1 fireman lift" },
  ],
  overview: {
    heading: "A dedicated commercial arrival",
    copy: "I/O Tower is the commercial address within the redevelopment of Rajnigandha CHSL. It has a dedicated commercial entrance and lobby, with separate access for I/O Residences. Each commercial floor offers one 4,700 sq. ft. RERA carpet area office for full-floor ownership.",
    specs: [
      "Dedicated commercial lobby",
      "Basement parking for the commercial component",
      "Fire-check lobbies",
      "Building management system",
      "Separate commercial and residential gates and lobbies",
    ],
  },
  offices: [
    {
      interest: "Full Floor",
      title: "Full-Floor Ownership",
      copy: "4,700 sq. ft. RERA carpet area. One office per floor. Explore two full-floor layouts with a dedicated commercial entrance, lobby and basement parking.",
      cta: "Enquire About a Full Floor",
      image: media.interior1,
      imageAlt: "Office interior — representational rendering",
    },
  ] satisfies readonly {
    interest: Interest;
    title: string;
    copy: string;
    cta: string;
    image: ImageAsset;
    imageAlt: string;
  }[],
  plans: [
    { id: "combined-1", label: "Full Floor — Option 1", image: media.planOption1 },
    { id: "combined-2", label: "Full Floor — Option 2", image: media.planOption2 },
  ],
  interiors: [
    { image: media.interior1, caption: "Office interior — representational rendering" },
    { image: media.interior2, caption: "Office interior — representational rendering" },
    { image: media.interior3, caption: "Office interior — representational rendering" },
    { image: media.interior4, caption: "Office interior — representational rendering" },
    { image: media.interior5, caption: "Office interior — representational rendering" },
  ],
  gallery: [
    { image: media.towerDusk, caption: "I/O Tower — tower elevation at dusk", portrait: true },
    { image: media.towerDay, caption: "I/O Tower — daylight tower elevation", portrait: true },
    { image: media.arrival, caption: "Landscaped arrival — project rendering", portrait: false },
    { image: media.rooftopDusk, caption: "Rooftop at dusk — project rendering", portrait: false },
    { image: media.pergola, caption: "Rooftop pergola — project rendering", portrait: false },
    { image: media.garden, caption: "Rooftop garden — project rendering", portrait: false },
  ],
  location: {
    heading: "Near Ram Mandir Railway Station",
    note: "Indicative travel times as shown in the project brochure.",
    radarLabel: "ODC / CONNECTIVITY RADAR",
    radarNote: "Schematic route vectors / not live traffic data.",
    routeLabel: "SELECTED CONNECTION",
    routeCta: "Open route in Maps",
    times: [
      { place: "Ram Mandir Railway Station", short: "RAM MANDIR", mins: 5 },
      { place: "Goregaon Station", short: "GOREGAON", mins: 8 },
      { place: "Western Express Highway", short: "WEH", mins: 10 },
      { place: "NESCO / JVLR", short: "NESCO", mins: 12 },
      { place: "CSMIA Terminal 2", short: "CSMIA T2", mins: 25 },
    ],
  },
} as const;

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const routeUrl = (place: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${COORDS}&destination=${encodeURIComponent(`${place}, Mumbai`)}`;
