export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  start: number;
  end: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  categoryTag: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  altText: string;
  highlights: string[];
  videoUrl?: string;
  mobileVideoUrl?: string;
  videoPoster?: string;
  videoCaptions?: { text: string; start: number; end: number }[];
  roadmap?: RoadmapStep[];
  gallery?: string[];
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: 'windows' | 'doors' | 'siding' | 'decks';
  categoryLabel: string;
  location: string;
  image: string;
  altText: string;
  description: string;
  longDescription?: string;
  videoUrl?: string;
  mobileVideoUrl?: string;
  videoPoster?: string;
  videoCaptions?: { text: string; start: number; end: number }[];
  roadmap?: RoadmapStep[];
  gallery?: string[];
  features?: string[];
  year?: string;
  scope?: string;
}

export interface ProjectGalleryItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  tag: string;
  location: string;
}

export type ServiceId = "windows" | "doors" | "siding" | "decks";

export interface RecentJob {
  id: number;
  src: string;
  alt: string;
  title: string;
  location: string;
  service: ServiceId;
}

/** Real job-site photos taken by the Lima Innovations crew. */
export const RECENT_JOBS: RecentJob[] = [
  {
    id: 13,
    src: "/images/jobs/decks-08.jpg",
    alt: "Cedar deck with a metal-roof gazebo and covered pergola over a stamped concrete patio",
    title: "Cedar Deck & Gazebo",
    location: "Northern Colorado",
    service: "decks",
  },
  {
    id: 15,
    src: "/images/jobs/siding-07.jpg",
    alt: "Single-story home finished in white James Hardie lap siding",
    title: "James Hardie Lap Siding",
    location: "Northern Colorado",
    service: "siding",
  },
  {
    id: 16,
    src: "/images/jobs/siding-15.jpg",
    alt: "Modern home with cream lap siding and crisp white corner trim",
    title: "Modern Siding & Trim",
    location: "Northern Colorado",
    service: "siding",
  },
  {
    id: 1,
    src: "/images/house5.jpg",
    alt: "Mountain estate transformation in Northern Colorado",
    title: "Mountain Estate Transformation",
    location: "Northern Colorado",
    service: "siding",
  },
  {
    id: 2,
    src: "/images/door-1.jpg",
    alt: "Architectural Craftsman entry doors with brick arch",
    title: "Craftsman Grand Entryway",
    location: "Loveland, CO",
    service: "doors",
  },
  {
    id: 3,
    src: "/images/house2-1.jpg",
    alt: "Modern dark siding renovation with covered entry deck and pergola",
    title: "Modern Dark Siding & Deck",
    location: "Fort Collins, CO",
    service: "siding",
  },
  {
    id: 4,
    src: "/images/house7.jpg",
    alt: "Architectural light lap siding with patio terrace and windows",
    title: "Architectural Lap Siding & Windows",
    location: "Windsor, CO",
    service: "siding",
  },
  {
    id: 5,
    src: "/images/door-2.jpg",
    alt: "Artisan dual entry doors with decorative stained glass interior view",
    title: "Artisan Dual Entry Doors",
    location: "Estes Park, CO",
    service: "doors",
  },
  {
    id: 6,
    src: "/images/house3-1.jpg",
    alt: "High-performance Anlin energy-saving windows with fresh siding",
    title: "High-Performance Window Wall",
    location: "Berthoud, CO",
    service: "windows",
  },
  {
    id: 7,
    src: "/images/house2-3.jpg",
    alt: "Contemporary alpine residence with vertical dark architectural cladding and deck",
    title: "Alpine Architectural Cladding",
    location: "Northern Colorado",
    service: "siding",
  },
  {
    id: 8,
    src: "/images/house4-1.jpg",
    alt: "Two-story horizontal lap siding and window installation in Colorado pines",
    title: "Two-Story Alpine Siding",
    location: "Red Feather Lakes, CO",
    service: "siding",
  },
  {
    id: 9,
    src: "/images/windows.jpg",
    alt: "Custom replacement interior window overlooking mountain views",
    title: "Panoramic Window Replacement",
    location: "Loveland, CO",
    service: "windows",
  },
  {
    id: 10,
    src: "/images/house6-1.jpg",
    alt: "Complete exterior siding and crisp white trim modernization",
    title: "Exterior Siding & Trim Modernization",
    location: "Longmont, CO",
    service: "siding",
  },
  {
    id: 11,
    src: "/images/house2-2.jpg",
    alt: "Detail of vertical board-and-batten dark siding and entry terrace",
    title: "Vertical Board-and-Batten & Terrace",
    location: "Fort Collins, CO",
    service: "siding",
  },
  {
    id: 12,
    src: "/images/house6-2.jpg",
    alt: "Residential siding transformation with stone pathway",
    title: "Curb Appeal Exterior Transformation",
    location: "Northern Colorado",
    service: "siding",
  },
];

export interface BeforeAfterItem {
  service: ServiceId;
  title: string;
  caption: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  /** Shown on the home page. */
  featured?: boolean;
}

/** Same spot photographed before and after the work, aligned for the drag slider. */
export const BEFORE_AFTER: BeforeAfterItem[] = [
  {
    service: "siding",
    featured: true,
    title: "Mobile home re-side",
    caption: "Old skin off, Kingspan GreenGuard wrap on, then new blue lap siding and white skirting all the way around.",
    before: "/images/before-after/mobile-home-before.jpg",
    after: "/images/before-after/mobile-home-after.jpg",
    beforeAlt: "Mobile home stripped to pink insulation and green Kingspan house wrap, ladder in front",
    afterAlt: "The same mobile home finished in blue lap siding with white skirting",
  },
  {
    service: "siding",
    featured: true,
    title: "Second-story siding",
    caption: "Old siding off down to the sheathing, then new lap siding and trim over the patio.",
    before: "/images/before-after/corner-before.jpg",
    after: "/images/before-after/corner-after.jpg",
    beforeAlt: "Upper wall stripped to OSB sheathing with ladders against it over a patio",
    afterAlt: "The same upper wall finished in cream lap siding with white trim",
  },
  {
    service: "windows",
    title: "Three new windows and siding",
    caption: "New Anlin windows set in bare sheathing, then insulated, wrapped and finished in tan lap siding.",
    before: "/images/before-after/window-wall-before.jpg",
    after: "/images/before-after/window-wall-after.jpg",
    beforeAlt: "Wall of new windows set in bare OSB sheathing with foam board leaning against it",
    afterAlt: "The same wall finished in tan lap siding around the new windows",
  },
];

export type JobPhase = "Start" | "Middle" | "Finish";

export interface JobStoryStep {
  phase: JobPhase;
  title: string;
  body: string;
  src: string;
  alt: string;
}

/**
 * One real siding job told from tear-off to final walkthrough. Every photo is
 * the same farmhouse, taken by the crew as the work moved.
 */
export const JOB_STORY: { title: string; service: string; location: string; steps: JobStoryStep[] } = {
  title: "Farmhouse re-side, start to finish",
  service: "James Hardie lap siding",
  location: "Northern Colorado",
  steps: [
    {
      phase: "Start",
      title: "Old siding off, down to the studs",
      body: "We strip the old siding so we can see what's behind the walls: rot, gaps and missing insulation. Nothing gets covered up.",
      src: "/images/jobs/siding-04.jpg",
      alt: "Farmhouse wall stripped to bare studs, windows covered in plastic during tear-off",
    },
    {
      phase: "Middle",
      title: "Walls insulated while they're open",
      body: "With the cavities exposed, the crew fills them with spray foam insulation. It's the one time the walls are this easy to reach.",
      src: "/images/jobs/siding-05.jpg",
      alt: "Crew member on scaffolding beside walls filled with teal spray foam insulation",
    },
    {
      phase: "Middle",
      title: "HardieWrap weather barrier",
      body: "James Hardie's HardieWrap goes on over the whole house to keep wind and water out of the wall before any siding is hung.",
      src: "/images/jobs/siding-06.jpg",
      alt: "Farmhouse fully wrapped in white HardieWrap weather barrier with a crew member at work",
    },
    {
      phase: "Finish",
      title: "New lap siding and trim",
      body: "Fiber cement lap siding, corner boards and window trim go up, then gutters go back on.",
      src: "/images/jobs/siding-07.jpg",
      alt: "The same side of the farmhouse finished in white lap siding with new trim and gutters",
    },
    {
      phase: "Finish",
      title: "Final walkthrough",
      body: "We walk the finished house with the owner and fix anything that isn't right before we call it done.",
      src: "/images/jobs/siding-08.jpg",
      alt: "Front of the finished farmhouse in white siding under a clear blue sky",
    },
  ],
};

export const PROCESS_STEPS: { title: string; body: string }[] = [
  {
    title: "Call or request a quote",
    body: "Tell us what you want to change. We reply within one business day.",
  },
  {
    title: "On-site measure and written quote",
    body: "We visit, measure, talk through options and leave you a clear written quote.",
  },
  {
    title: "Installation",
    body: "Our crew installs, keeps the site tidy and keeps you posted as work moves.",
  },
  {
    title: "Final walkthrough",
    body: "We walk the finished work with you and fix anything that isn't right.",
  },
];

/** Real job-site photos per service: finished work and in-progress steps. */
export const SERVICE_GALLERY_IMAGES: Record<string, ProjectGalleryItem[]> = {
  windows: [
    {
      id: 1,
      src: "/images/house3-1.jpg",
      alt: "Energy-efficient windows with dark frames",
      title: "High-performance window wall",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 2,
      src: "/images/windows.jpg",
      alt: "Custom replacement window, interior view",
      title: "Picture window with a view",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 3,
      src: "/images/jobs/windows-01.jpg",
      alt: "New windows with fresh lap siding",
      title: "New windows with fresh lap siding",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 4,
      src: "/images/jobs/windows-02.jpg",
      alt: "Window install over insulation board",
      title: "Window install over insulation board",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 5,
      src: "/images/jobs/windows-03.jpg",
      alt: "Replacement window, flashed and wrapped",
      title: "Replacement window, flashed and wrapped",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 6,
      src: "/images/jobs/windows-04.jpg",
      alt: "Mobile home window replacement",
      title: "Mobile home window replacement",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 7,
      src: "/images/jobs/windows-05.jpg",
      alt: "Interior view during window install",
      title: "Interior view during window install",
      tag: "windows",
      location: "Northern Colorado",
    },
    {
      id: 8,
      src: "/images/jobs/windows-06.jpg",
      alt: "New slider window, interior",
      title: "New slider window, interior",
      tag: "windows",
      location: "Northern Colorado",
    },
  ],
  doors: [
    {
      id: 1,
      src: "/images/door-1.jpg",
      alt: "Craftsman double entry doors under a brick arch",
      title: "Craftsman double entry doors",
      tag: "doors",
      location: "Northern Colorado",
    },
    {
      id: 2,
      src: "/images/door-2.jpg",
      alt: "Double entry doors with decorative glass, interior view",
      title: "Double doors with leaded glass",
      tag: "doors",
      location: "Northern Colorado",
    },
    {
      id: 3,
      src: "/images/jobs/doors-01.jpg",
      alt: "Entry door with new house wrap",
      title: "Entry door with new house wrap",
      tag: "doors",
      location: "Northern Colorado",
    },
    {
      id: 4,
      src: "/images/jobs/doors-02.jpg",
      alt: "Framing a new door opening",
      title: "Framing a new door opening",
      tag: "doors",
      location: "Northern Colorado",
    },
    {
      id: 5,
      src: "/images/jobs/doors-03.jpg",
      alt: "Rebuilt opening, ready for the door",
      title: "Rebuilt opening, ready for the door",
      tag: "doors",
      location: "Northern Colorado",
    },
  ],
  siding: [
    {
      id: 1,
      src: "/assets/images/siding-nova.jpg",
      alt: "Dark vertical siding with a covered entry",
      title: "Modern dark cladding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 2,
      src: "/assets/images/siding-etapa-2-hardiewrap.jpg",
      alt: "House wrapped in HardieWrap weather barrier",
      title: "HardieWrap before new siding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 3,
      src: "/assets/images/siding-etapa-3-finalizado.jpg",
      alt: "Finished fiber cement lap siding",
      title: "Fiber cement siding, finished",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 4,
      src: "/images/house4-1.jpg",
      alt: "Two-story home with new lap siding in the pines",
      title: "Two-story lap siding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 5,
      src: "/images/jobs/siding-01.jpg",
      alt: "Before: weathered wood siding",
      title: "Before: weathered wood siding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 6,
      src: "/images/jobs/siding-02.jpg",
      alt: "House wrap and new windows going in",
      title: "House wrap and new windows going in",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 7,
      src: "/images/jobs/siding-03.jpg",
      alt: "New lap siding, finished",
      title: "New lap siding, finished",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 8,
      src: "/images/jobs/siding-04.jpg",
      alt: "Old siding stripped to the studs",
      title: "Old siding stripped to the studs",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 9,
      src: "/images/jobs/siding-05.jpg",
      alt: "Insulating the walls before wrap",
      title: "Insulating the walls before wrap",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 10,
      src: "/images/jobs/siding-06.jpg",
      alt: "HardieWrap weather barrier",
      title: "HardieWrap weather barrier",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 11,
      src: "/images/jobs/siding-07.jpg",
      alt: "Finished James Hardie lap siding",
      title: "Finished James Hardie lap siding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 12,
      src: "/images/jobs/siding-08.jpg",
      alt: "Complete exterior, front view",
      title: "Complete exterior, front view",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 13,
      src: "/images/jobs/siding-09.jpg",
      alt: "New siding with trim and gable details",
      title: "New siding with trim and gable details",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 14,
      src: "/images/jobs/siding-10.jpg",
      alt: "Mobile home: Kingspan wrap",
      title: "Mobile home: Kingspan wrap",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 15,
      src: "/images/jobs/siding-11.jpg",
      alt: "Weather barrier on a manufactured home",
      title: "Weather barrier on a manufactured home",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 16,
      src: "/images/jobs/siding-12.jpg",
      alt: "Repairing rotted sheathing",
      title: "Repairing rotted sheathing",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 17,
      src: "/images/jobs/siding-13.jpg",
      alt: "New sheathing before siding",
      title: "New sheathing before siding",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 18,
      src: "/images/jobs/siding-14.jpg",
      alt: "Finished siding on a modern home",
      title: "Finished siding on a modern home",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 19,
      src: "/images/jobs/siding-15.jpg",
      alt: "Clean trim and corner details",
      title: "Clean trim and corner details",
      tag: "siding",
      location: "Northern Colorado",
    },
    {
      id: 20,
      src: "/images/jobs/siding-16.jpg",
      alt: "Vertical metal siding, dark finish",
      title: "Vertical metal siding, dark finish",
      tag: "siding",
      location: "Northern Colorado",
    },
  ],
  decks: [
    {
      id: 1,
      src: "/images/jobs/decks-08.jpg",
      alt: "Cedar deck with gazebo and covered pergola",
      title: "Cedar deck with gazebo and covered pergola",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 8,
      src: "/images/jobs/decks-09.jpg",
      alt: "Cedar front porch deck with stone steps",
      title: "Cedar front porch deck with stone steps",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 9,
      src: "/images/jobs/decks-10.jpg",
      alt: "Elevated composite deck with white railing",
      title: "Elevated composite deck with white railing",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 10,
      src: "/images/jobs/decks-11.jpg",
      alt: "Covered entry deck and composite stairs",
      title: "Covered entry deck and composite stairs",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 11,
      src: "/images/jobs/decks-12.jpg",
      alt: "Wraparound deck with mountain views",
      title: "Wraparound deck with mountain views",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 2,
      src: "/images/jobs/decks-02.jpg",
      alt: "Upper deck and entry",
      title: "Upper deck and entry",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 3,
      src: "/images/jobs/decks-03.jpg",
      alt: "Exterior stairs to the upper deck",
      title: "Exterior stairs to the upper deck",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 4,
      src: "/images/jobs/decks-04.jpg",
      alt: "Railing cap detail",
      title: "Railing cap detail",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 5,
      src: "/images/jobs/decks-05.jpg",
      alt: "Deck stairs and railing work",
      title: "Deck stairs and railing work",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 6,
      src: "/images/jobs/decks-06.jpg",
      alt: "Pergola framing over the deck",
      title: "Pergola framing over the deck",
      tag: "decks",
      location: "Northern Colorado",
    },
    {
      id: 7,
      src: "/images/jobs/decks-07.jpg",
      alt: "Deck during the siding job",
      title: "Deck during the siding job",
      tag: "decks",
      location: "Northern Colorado",
    },
  ],
};


export const LIMA_CONFIG = {
  company: {
    legalName: "Lima Innovations LLC",
    brandName: "LIMA INNOVATIONS",
    brandSuffix: "LLC",
    tagline: "Quality Exterior Improvements. Built to Last.",
    primaryLocation: "Loveland, Colorado",
    region: "Northern Colorado",
    phone: "(970) 775-1830",
    phoneHref: "tel:+19707751830",
    email: "magiollilima@hotmail.com",
    emailHref: "mailto:magiollilima@hotmail.com",
    address: "Loveland, Colorado",
    businessHours: "Monday to Saturday, 8 am to 6 pm",
    licenseInfo: "Licensed & Fully Insured",
  },

  serviceAreas: [
    { city: "Loveland", state: "CO", isPrimary: true, note: "Home Base & Primary Hub" },
    { city: "Fort Collins", state: "CO", isPrimary: false, note: "Full Service Area" },
    { city: "Longmont", state: "CO", isPrimary: false, note: "Full Service Area" },
    { city: "Windsor", state: "CO", isPrimary: false, note: "Full Service Area" },
    { city: "Berthoud", state: "CO", isPrimary: false, note: "Full Service Area" },
    { city: "Greeley", state: "CO", isPrimary: false, note: "Full Service Area" },
  ],

  services: [
    {
      id: "windows",
      title: "Windows",
      categoryTag: "Energy Efficiency & Comfort",
      shortDesc: "Improve your home's comfort, efficiency, and appearance with professionally installed windows.",
      fullDesc: "Colorado's dramatic temperature shifts demand high-performance glazing. We deliver precision window installations featuring advanced low-E glass, heavy-duty insulating frames, and custom architectural fits that lower energy bills and keep your home cozy year-round.",
      image: "/images/house3-1.jpg",
      altText: "Modern residential window installation showcasing natural mountain light",
      videoUrl: "/assets/videos/windows-install-scroll-v3.mp4",
      mobileVideoUrl: "/assets/videos/mobile/windows-720.mp4",
      videoPoster: "/assets/videos/windows-install-poster-v3.jpg",
      videoCaptions: [
        { text: "Scaffolding erection and structural masonry opening prep.", start: 0.05, end: 0.28 },
        { text: "Precision shimming and composite frame anchoring.", start: 0.30, end: 0.52 },
        { text: "Triple-pane Low-E architectural glass installation.", start: 0.55, end: 0.78 },
        { text: "Continuous closed-cell airtight perimeter seal.", start: 0.80, end: 0.98 }
      ],
      roadmap: [
        {
          step: 1,
          title: "Multi-Story Staging & Masonry Prep",
          description: "Erecting structural scaffolding and laser-plumbing stone masonry rough openings for multi-level glass installation.",
          start: 0,
          end: 0.25
        },
        {
          step: 2,
          title: "Thermal Frame Fastening & Shimming",
          description: "Setting high-performance insulated composite frames with masonry anchor fasteners and moisture sill pans.",
          start: 0.25,
          end: 0.50
        },
        {
          step: 3,
          title: "Low-E Triple-Pane Glazing",
          description: "Securing architectural triple-pane Low-E insulated glass units with argon gas barrier for maximum UV defense.",
          start: 0.50,
          end: 0.75
        },
        {
          step: 4,
          title: "Airtight Thermal Seal & Casing Finish",
          description: "Injecting expanding closed-cell foam insulation and applying elastomeric architectural sealants around all stone transitions.",
          start: 0.75,
          end: 1.0
        }
      ],
      highlights: [
        "Double & triple pane low-E insulating glass",
        "Precision weather-sealing against Colorado drafts",
        "Custom replacement & architectural styles",
        "Acoustic dampening and UV interior protection"
      ]
    },
    {
      id: "doors",
      title: "Doors",
      categoryTag: "Curb Appeal & Security",
      shortDesc: "Upgrade your home's entrance with durable, stylish, and professionally installed exterior doors.",
      fullDesc: "Your exterior doors are your home's first impression and primary security barrier. We install high-durability fiberglass, steel, and artisan wood entrance doors, patio sliders, and French doors built to resist warping, drafts, and forced entry.",
      image: "/images/door-1.jpg",
      altText: "Contemporary residential exterior front door with architectural hardware",
      videoUrl: "/assets/videos/doors-scroll-keyint.mp4",
      mobileVideoUrl: "/assets/videos/mobile/doors-720.mp4",
      videoPoster: "/assets/videos/doors-poster.jpg",
      videoCaptions: [
        { text: "Structural squaring, header reinforcement, and laser leveling.", start: 0.05, end: 0.28 },
        { text: "Heavy-duty thermal jamb assembly and threshold anchoring.", start: 0.30, end: 0.52 },
        { text: "Precision hanging of custom double entry doors and hardware.", start: 0.55, end: 0.78 },
        { text: "Finished architectural casing and weather-tight compression seal.", start: 0.80, end: 0.98 }
      ],
      roadmap: [
        {
          step: 1,
          title: "Structural Squaring & Laser Leveling",
          description: "Inspecting opening tolerances, plumbing rough studs, and reinforcing header load capacity with precision laser instruments.",
          start: 0,
          end: 0.25
        },
        {
          step: 2,
          title: "Thermal Jamb Assembly & Threshold Bed",
          description: "Anchoring heavy-duty composite jambs with thermal break sill pan to block drafts and prevent subfloor moisture seepage.",
          start: 0.25,
          end: 0.50
        },
        {
          step: 3,
          title: "Hanging Dual Doors & Multi-Point Locks",
          description: "Mounting architectural door slabs on heavy-duty ball-bearing hinges and configuring continuous multi-point deadbolt security.",
          start: 0.50,
          end: 0.75
        },
        {
          step: 4,
          title: "Compression Weatherseals & Artisan Casing",
          description: "Installing magnetic compression weatherstripping and custom-milled architectural trim for airtight, weather-tight elegance.",
          start: 0.75,
          end: 1.0
        }
      ],
      highlights: [
        "Reinforced multi-point locking mechanisms",
        "High-density thermal insulation cores",
        "Weather-resistant finishes and custom thresholds",
        "Smooth-glide patio sliders and multi-panel systems"
      ]
    },
    {
      id: "siding",
      title: "Siding",
      categoryTag: "All-Weather Defense",
      shortDesc: "Protect your home from the elements while giving your exterior a fresh, updated look.",
      fullDesc: "Protect your exterior from high-altitude UV rays, heavy mountain snow, and severe hail storms. We specialize in robust fiber cement, engineered wood, and premium composite siding that dramatically boosts curb appeal while providing a durable barrier.",
      image: "/assets/images/siding-nova.jpg",
      altText: "Modern dark panel siding renovation with covered entry deck",
      videoUrl: "/videos/facade-renovation.mp4",
      mobileVideoUrl: "/assets/videos/mobile/siding-720.mp4",
      videoPoster: "/assets/videos/transformation-poster.jpg",
      videoCaptions: [
        { text: "Every transformation starts with a solid foundation.", start: 0.05, end: 0.28 },
        { text: "Protection begins beneath the surface.", start: 0.30, end: 0.52 },
        { text: "Precision in every siding detail.", start: 0.55, end: 0.78 },
        { text: "A renewed exterior. Built to last.", start: 0.80, end: 0.98 }
      ],
      roadmap: [
        {
          step: 1,
          title: "Tear-Off & Substrate Inspection",
          description: "Stripping deteriorated exterior cladding, evaluating structural sheathing integrity, and repairing sub-wall framing.",
          start: 0,
          end: 0.25
        },
        {
          step: 2,
          title: "HardieWrap Weather Barrier System",
          description: "Applying non-woven breathable weather resistive barrier with sealed flashing tape around all penetrations and corners.",
          start: 0.25,
          end: 0.50
        },
        {
          step: 3,
          title: "Laser-Aligned Fiber Cement Installation",
          description: "Fastening high-durability horizontal lap panels and natural cedar trim accents with calibrated blind-nailing fasteners.",
          start: 0.50,
          end: 0.75
        },
        {
          step: 4,
          title: "Mitered Corners & Architectural Sealants",
          description: "Precision-cutting seamless corner joints, applying elastomeric architectural sealants, and inspecting UV-cured finish.",
          start: 0.75,
          end: 1.0
        }
      ],
      highlights: [
        "Hail and impact-resistant siding options",
        "Breathable moisture and wind barrier installation",
        "Modern architectural colors and natural wood grains",
        "Precision mitered corners and architectural trim"
      ]
    },
    {
      id: "decks",
      title: "Decks",
      categoryTag: "Outdoor Colorado Living",
      shortDesc: "Create a space to enjoy Colorado's outdoors with a deck designed around your home and lifestyle.",
      fullDesc: "Take full advantage of 300 days of Colorado sunshine. From spacious multi-level entertainment decks to private cedar and composite outdoor retreats, we engineer sturdy structures designed to handle snow loads and mountain living.",
      image: "/images/jobs/decks-08.jpg",
      altText: "Cedar deck with a metal-roof gazebo and covered pergola under a blue Colorado sky",
      videoUrl: "/assets/videos/decks-scroll-keyint.mp4",
      mobileVideoUrl: "/assets/videos/mobile/decks-720.mp4",
      videoPoster: "/assets/videos/decks-poster.jpg",
      videoCaptions: [
        { text: "Precision vertical posts and anchor foundation.", start: 0.05, end: 0.28 },
        { text: "Heavy timber rim joists and reinforced floor frame.", start: 0.30, end: 0.52 },
        { text: "Premium cedar decking layout and stair stringers.", start: 0.55, end: 0.78 },
        { text: "Completed balustrade railing and integrated stairs.", start: 0.80, end: 0.98 }
      ],
      roadmap: [
        {
          step: 1,
          title: "Helical Footings & Pier Excavation",
          description: "Excavating below Colorado frost line and driving engineered helical piers to support heavy mountain snow loads.",
          start: 0,
          end: 0.25
        },
        {
          step: 2,
          title: "Glulam Beam Framing & Joist Ledger",
          description: "Erecting structural glulam beams with heavy-duty powder-coated galvanized steel framing brackets and joists.",
          start: 0.25,
          end: 0.50
        },
        {
          step: 3,
          title: "Composite Decking & Hidden Fasteners",
          description: "Securing capped polymer composite boards using stainless steel hidden clips for a smooth, splinter-free surface.",
          start: 0.50,
          end: 0.75
        },
        {
          step: 4,
          title: "Cable Balusters & Low-Voltage Lighting",
          description: "Mounting slimline black aluminum cable railing systems and wiring subtle recessed perimeter and step LED lighting.",
          start: 0.75,
          end: 1.0
        }
      ],
      highlights: [
        "Low-maintenance composite & natural cedar/redwood",
        "Engineered footings and heavy-duty load framing",
        "Integrated railings, stairs, and modern accents",
        "Built-in perimeter and stair step low-voltage LED lighting"
      ]
    }
  ] as ServiceItem[]
};
