export type Sector =
  | 'justice'
  | 'education'
  | 'health'
  | 'residential'
  | 'commercial'
  | 'humanitarian';

export const sectorLabels: Record<Sector, string> = {
  justice: 'Courts & government',
  education: 'Education',
  health: 'Health',
  residential: 'Housing',
  commercial: 'Commercial & industrial',
  humanitarian: 'Humanitarian',
};

export interface Project {
  slug: string;
  title: string;
  /** Leave out when the profile does not name the client. */
  client?: string;
  location: string;
  sector: Sector;
  works: string;
  photo?: string;
  featured?: boolean;
  /** Projects with a case study get their own page. */
  caseStudy?: {
    intro: string[];
    facts: { label: string; value: string }[];
    gallery: { photo: string; caption: string }[];
  };
}

export const projects: Project[] = [
  {
    slug: 'rukungiri-high-court',
    title: 'Rukungiri High Court',
    client: 'The Judiciary of Uganda',
    location: 'Rukungiri',
    sector: 'justice',
    works: 'Two-storey court building with holding cells and an external four-stance toilet block.',
    photo: 'rukungiri-front',
    featured: true,
    caseStudy: {
      intro: [
        'The Judiciary contracted us to build a new High Court for Rukungiri: a two-storey court building with holding cells, and an external four-stance toilet block.',
        'The building is a reinforced concrete frame with an arched, colonnaded entrance, face-brick end walls and a tiled hipped roof. We also built the paved approach, staircases and walkways.',
        'When the works were complete, officials from the Judiciary inspected the building with our site team and the court was formally handed over.',
      ],
      facts: [
        { label: 'Client', value: 'The Judiciary of Uganda' },
        { label: 'Location', value: 'Rukungiri District' },
        { label: 'Structure', value: 'Two-storey reinforced concrete frame' },
        { label: 'Scope', value: 'Court building, holding cells, toilet block, external works' },
        { label: 'Status', value: 'Completed and handed over' },
      ],
      gallery: [
        { photo: 'rukungiri-side', caption: 'The finished court from the approach road' },
        { photo: 'rukungiri-portico', caption: 'Inspection at the colonnaded entrance' },
        { photo: 'rukungiri-courtroom', caption: 'A courtroom, finished and furnished' },
        { photo: 'rukungiri-stairs', caption: 'Officials touring the upper floors' },
        { photo: 'rukungiri-toilet-block', caption: 'The external toilet block' },
        { photo: 'rukungiri-boardroom', caption: 'Handover meeting in the boardroom' },
        { photo: 'rukungiri-certificate', caption: 'Formal handover to the Judiciary' },
        { photo: 'rukungiri-handover-group', caption: 'The Judiciary and Hebron teams at handover' },
      ],
    },
  },
  {
    slug: 'bulindo-apartments',
    title: 'Bulindo Apartments',
    // TODO: confirm client name and project details with Hebron.
    client: 'Private development',
    location: 'Bulindo, Wakiso',
    sector: 'residential',
    works: 'Multi-storey apartment block with fitted kitchens, wardrobes and modern bathrooms.',
    photo: 'bulindo-exterior',
    featured: true,
    caseStudy: {
      intro: [
        'A four-storey apartment block in Bulindo, with balconies on every floor and a walled, gated compound.',
        'Inside, we finished every unit to move-in standard: fitted kitchens with granite worktops, full-height wardrobes, frameless glass shower enclosures, LED mirrors and glass balcony balustrades.',
      ],
      facts: [
        { label: 'Location', value: 'Bulindo, Wakiso District' },
        { label: 'Type', value: 'Residential apartments' },
        { label: 'Storeys', value: 'Four' },
        { label: 'Finishes', value: 'Fitted kitchens, wardrobes, glass showers, glass balustrades' },
      ],
      gallery: [
        { photo: 'bulindo-street', caption: 'The block from the street' },
        { photo: 'bulindo-kitchen', caption: 'Fitted kitchen with granite worktop' },
        { photo: 'bulindo-bathroom', caption: 'Bathroom with frameless shower enclosure' },
        { photo: 'bulindo-wardrobe', caption: 'Full-height fitted wardrobe' },
        { photo: 'bulindo-balcony', caption: 'Glass balustrade on the balcony' },
        { photo: 'bulindo-mirror', caption: 'Back-lit LED mirror' },
        { photo: 'bulindo-ensuite', caption: 'En-suite with corner shower' },
        { photo: 'bulindo-kitchen-2', caption: 'Kitchen base units' },
      ],
    },
  },
  {
    slug: 'adit-mall',
    title: 'ADIT Mall, Phase 1',
    client: 'Private developer',
    location: 'Mbarara',
    sector: 'commercial',
    works:
      'Concrete-framed mall with basement parking, two shopping levels, conference space, restaurant, spa and pool. It now houses Tropical Bank Mbarara.',
    photo: 'adit-mall',
    featured: true,
  },
  {
    slug: 'le-memorial-hospital',
    title: 'Le Memorial Medical Centre',
    client: 'Lawsam Chemicals Ltd',
    location: 'Kitiko, Mutungo, Wakiso',
    sector: 'health',
    works: 'Multi-storey reinforced concrete hospital with retaining walls and steel roof trusses.',
    photo: 'le-memorial',
    featured: true,
  },
  {
    slug: 'rubirizi-justice-centre',
    title: 'Rubirizi Justice Centre',
    client: 'The Judiciary of Uganda',
    location: 'Rubirizi',
    sector: 'justice',
    works: 'Magistrates court, DPP offices and police block on a terraced hillside site.',
    photo: 'rubirizi-justice',
    featured: true,
  },
  {
    slug: 'greenhill-buwaate',
    title: 'Greenhill Academy, Buwaate',
    client: 'Greenhill Holdings Ltd',
    location: 'Buwaate, Wakiso',
    sector: 'education',
    works:
      'Second-phase campus: three-level reinforced concrete block for upper primary, offices, library and multipurpose hall.',
    photo: 'greenhill-buwaate',
    featured: true,
  },
  {
    slug: 'greenhill-kibuli',
    title: 'Greenhill Academy, Kibuli',
    client: 'Greenhill Holdings Ltd',
    location: 'Kibuli, Kampala',
    sector: 'education',
    works:
      'Four-storey steel-framed dormitories, an infirmary, a 15 m water tank stand and a three-level nursery block.',
    photo: 'greenhill-kibuli',
  },
  {
    slug: 'kabale-courts',
    title: 'Kabale Courts Building',
    client: 'Justice, Law & Order Sector',
    location: 'Kabale',
    sector: 'justice',
    works: 'Multi-storey court building with cells, guard house, fencing and paved parking.',
    photo: 'kabale-high-court',
  },
  {
    slug: 'odpp-regional-offices',
    title: 'ODPP regional offices',
    client: 'Office of the Director of Public Prosecutions',
    location: 'Kabale, Soroti, Kamuli, Kumi, Dokolo',
    sector: 'justice',
    works:
      'Regional and district prosecution offices with external toilets, gates, paved parking and drainage.',
    photo: 'dpp-kabale',
  },
  {
    slug: 'kibuku-magistrates-court',
    title: 'Kibuku Magistrates Court',
    location: 'Kibuku',
    sector: 'justice',
    works: 'Face-brick court building with paved walkways.',
    photo: 'kibuku-court',
  },
  {
    slug: 'kcca-employment-bureau',
    title: 'KCCA Training Centre & Employment Bureau',
    client: 'Kampala Capital City Authority',
    location: 'Plot 1 Ssezibwa Road, Kampala',
    sector: 'justice',
    works:
      'Renovation and remodelling: re-roofing, internal and external finishes, aluminium windows and doors, new parking and driveway.',
    photo: 'kcca-bureau',
  },
  {
    slug: 'fao-uganda-offices',
    title: 'FAO Uganda offices',
    client: 'Food and Agriculture Organization of the UN',
    location: 'Buganda Road, Kampala',
    sector: 'commercial',
    works: 'External works, internal renovation, glass partitioning and roof replacement.',
  },
  {
    slug: 'unops-radiology',
    title: 'Radiology room refurbishment',
    client: 'UNOPS',
    location: 'Adjumani, Kiboga and Buliisa hospitals',
    sector: 'health',
    works:
      'Seven radiology rooms refurbished with lead wall linings, plus power installation with back-up lines and automatic relays.',
  },
  {
    slug: 'unops-ntinda-vti',
    title: 'Vocational Training Institute, Ntinda',
    client: 'UNOPS',
    location: 'Ntinda, Kampala',
    sector: 'education',
    works: 'Two-storey face-brick training buildings, guard house and paved compound.',
    photo: 'unops-ntinda',
  },
  {
    slug: 'nile-river-skilling-institute',
    title: 'Nile River Skilling Institute',
    client: 'Nile River Skilling Institute',
    location: 'Kawolo, Lugazi',
    sector: 'education',
    works:
      'Low-rise campus on rocky, mountainous terrain: terracing, drainage, green energy installation and pre-engineered steel roofs.',
  },
  {
    slug: 'gulu-university',
    title: 'Gulu University building complexes',
    client: 'Samhee Construction Co. Ltd (main contractor)',
    location: 'Gulu',
    sector: 'education',
    works:
      'Reinforced concrete frames, scaffolding and formwork for three multi-storey blocks: Faculty of Agriculture, Library and Laboratory.',
  },
  {
    slug: 'busitema-university',
    title: 'Busitema University lecture blocks',
    client: 'Busitema University',
    location: 'Namasagali campus, Kamuli',
    sector: 'education',
    works: 'Two steel-framed lecture blocks with electrical and mechanical works.',
  },
  {
    slug: 'peas-kichwamba',
    title: 'PEAS Kichwamba High School',
    client: 'PEAS Uganda',
    location: 'Kabarole',
    sector: 'education',
    works: 'Administration block, classrooms, dormitory, latrines, fencing and gate.',
    photo: 'peas-kichwamba',
  },
  {
    slug: 'busia-secondary-schools',
    title: 'Lunyo Hill & Busiime secondary schools',
    client: 'Busiime SS and Lunyo Hill SS (UPPET programme)',
    location: 'Busia',
    sector: 'education',
    works: 'Classroom blocks, multipurpose science blocks and lined latrines at two schools.',
    photo: 'lunyo-hill',
  },
  {
    slug: 'katosi-staff-houses',
    title: 'Katosi Water Treatment Plant staff houses',
    client: 'Sogea Satom (for NWSC)',
    location: 'Katosi, Mukono',
    sector: 'residential',
    works: 'Blue- and white-collar staff houses built to European and Ugandan standards.',
    photo: 'katosi-houses',
  },
  {
    slug: 'gazron-apartments',
    title: 'Gazron Apartment Suites',
    client: 'Gazron Ltd',
    location: 'Old Butabika Road, Kampala',
    sector: 'residential',
    works:
      'Three-storey mixed-use building of 2,715 m² with furnished apartments, underground tank, CCTV and perimeter wall.',
  },
  {
    slug: 'grand-global-hotel',
    title: 'Grand Global Hotel',
    client: 'Grand Global Hotel',
    location: 'Kikoni, Makerere',
    sector: 'commercial',
    works: 'Two phases of a nine-level reinforced concrete hotel with retaining walls and flat roof.',
  },
  {
    slug: 'all-saints-cathedral',
    title: 'All Saints Cathedral works',
    client: 'Church of Uganda',
    location: 'Nakasero, Kampala',
    sector: 'commercial',
    works:
      'Public washrooms and offices, aluminium and steel windows, gate canopy, guard house and storm-water drainage.',
    photo: 'all-saints',
  },
  {
    slug: 'hima-cement',
    title: 'Hima Cement plant works',
    client: 'Hima Cement Ltd',
    location: 'Kasese',
    sector: 'commercial',
    works:
      '5,000 m² alternative-fuel shed in structural steel, a two-storey guest house and a boundary wall.',
    photo: 'hima-af-shed',
  },
  {
    slug: 'kobil-filling-stations',
    title: 'Kobil filling stations',
    location: 'Mbarara, Kabale, Masindi, Buwama',
    sector: 'commercial',
    works: 'Forecourt canopies, shops and paved forecourts at four stations.',
    photo: 'kobil-station',
  },
  {
    slug: 'huye-stadium',
    title: 'Huye Stadium canopy',
    location: 'Huye, Rwanda',
    sector: 'commercial',
    works: 'Steel roof canopy trusses fabricated in our workshop and delivered to Rwanda.',
    photo: 'huye-canopy',
  },
  {
    slug: 'bidibidi-child-friendly-space',
    title: 'Child Friendly Space, Bidibidi',
    client: 'Save the Children',
    location: 'Bidibidi settlement, Yumbe',
    sector: 'humanitarian',
    works: 'Two-classroom block, lined latrines, chain-link fence and gate.',
  },
  {
    slug: 'wanyange-primary-school',
    title: 'Wanyange Primary School',
    client: 'Norwegian Refugee Council',
    location: 'Rhino Camp, Arua',
    sector: 'humanitarian',
    works: 'Three-classroom block and lined latrines in a refugee settlement.',
  },
  {
    slug: 'kawempe-inclusive-latrines',
    title: 'Inclusive school latrines, Kawempe',
    client: 'African Evangelistic Enterprise Uganda',
    location: 'Kawempe Division, Kampala',
    sector: 'humanitarian',
    works: 'Nine eight-stance inclusive VIP latrines at nine primary schools.',
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
