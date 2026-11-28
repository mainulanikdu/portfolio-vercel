export interface FormationMeta {
  id: string;
  code: string;
  name: string;
  color: number;
}

export interface GrowthStage {
  badge: string;
  tag: string;
  shortTitle: string;
  title: string;
  desc: string;
  pillars: string[];
}

export interface RoleScope {
  key: 'beup' | 'bansdoc';
  period: string;
  title: string;
  org: string;
  overview: string;
  deliverables: string[];
  tags: string[];
}

export type SkillCategory = 'revenue' | 'client' | 'systems';

export interface VerifiedSkill {
  title: string;
  cat: SkillCategory;
  catLabel: string;
  icon: 'target' | 'scale' | 'workflow' | 'database' | 'folder-archive' | 'file-spreadsheet';
  summary: string;
  detail: string;
}

export interface ExecutiveShowcase {
  id: string;
  eyebrow: string;
  title: string;
  organization: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  tone: 'gold' | 'cyan' | 'cobalt';
  tags: string[];
  targetHref: string;
  ctaLabel: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  icon:
    | 'database'
    | 'file-spreadsheet'
    | 'presentation'
    | 'file-text'
    | 'book-marked'
    | 'folder-archive'
    | 'target'
    | 'bar-chart-3'
    | 'workflow'
    | 'handshake';
  accent: 'gold' | 'cyan' | 'cobalt';
}

// Preserved verbatim contact, social, and resume download links
export const LINKS = {
  resumeHref: '/Mainul_Islam_Anik_Resume.pdf',
  resumeDownload: 'Mainul_Islam_Anik_Resume.pdf',
  email: 'mainul.anik.du@gmail.com',
  emailHref: 'mailto:mainul.anik.du@gmail.com',
  phoneDisplay: '+880 1865-633433',
  phoneCompact: '+8801865633433',
  phoneHref: 'tel:+8801865633433',
  whatsappDisplay: '+880 1865-633433',
  whatsappHref: 'https://wa.me/8801865633433',
  linkedinDisplay: 'linkedin.com/in/mainul-islam-anik',
  linkedinHref: 'https://www.linkedin.com/in/mainul-islam-anik',
  location: 'Banasree, Dhaka, Bangladesh',
} as const;

export const FORMATIONS: FormationMeta[] = [
  { id: 'hero', code: '01', name: 'Orbital Core', color: 0x06b6d4 },
  { id: 'lifecycle', code: '02', name: 'Growth Helix', color: 0x3b82f6 },
  { id: 'experience', code: '03', name: 'Executive Prism', color: 0x06b6d4 },
  { id: 'skills', code: '04', name: 'Neural Matrix', color: 0x818cf8 },
  { id: 'credentials', code: '05', name: 'Prestige Crown', color: 0xf5c26b },
  { id: 'contact', code: '06', name: 'Signal Beacon', color: 0x10b981 },
];

export const GROWTH_STAGES: GrowthStage[] = [
  {
    badge: 'Stage 01 / 04',
    tag: 'Business Development',
    shortTitle: 'Lead Generation & Qualification',
    title: 'Lead Generation & Qualification',
    desc: 'Driving structured business development initiatives across the IT and technology services sector—identifying commercial opportunities early and organizing leads into a clear, actionable CRM pipeline.',
    pillars: [
      'Proactive B2B lead generation and market opportunity discovery.',
      'Disciplined CRM tracking and structured pipeline management.',
      'Aligning agency tech services with verified client priorities.',
    ],
  },
  {
    badge: 'Stage 02 / 04',
    tag: 'Commercial Conversion',
    shortTitle: 'Consultative Negotiation',
    title: 'Consultative Negotiation',
    desc: 'Converting qualified prospects into long-term clients through consultative discovery, clear value positioning, and transparent scope negotiation focused on measurable business outcomes.',
    pillars: [
      'Translating business challenges into structured technology proposals.',
      'Poised, analytical negotiation of terms, deliverables, and timelines.',
      'Converting agency opportunities into durable client partnerships.',
    ],
  },
  {
    badge: 'Stage 03 / 04',
    tag: 'Internal Orchestration',
    shortTitle: 'Cross-Functional Delivery',
    title: 'Cross-Functional Delivery',
    desc: 'Coordinating closely with internal engineering, design, and operations teams to ensure timely service execution, accurate documentation, and high client satisfaction.',
    pillars: [
      'Serving as the unified bridge between clients and internal delivery teams.',
      'Maintaining clean records, milestones, and stakeholder clarity.',
      'Resolving operational bottlenecks early to protect client trust.',
    ],
  },
  {
    badge: 'Stage 04 / 04',
    tag: 'Account Stewardship',
    shortTitle: 'Key Account Retention & Growth',
    title: 'Key Account Retention & Growth',
    desc: 'Managing a portfolio of key client accounts as the primary point of contact—supporting agency sales strategy, pipeline reporting, account retention, and sustainable revenue growth.',
    pillars: [
      'Primary relationship steward for high-priority client accounts.',
      'Executive sales strategy support, pipeline tracking, and reporting.',
      'Sustaining long-term client partnerships with measurable outcomes.',
    ],
  },
];

export const ROLE_DATA: Record<'beup' | 'bansdoc', RoleScope> = {
  beup: {
    key: 'beup',
    period: 'Apr 2025 – Present · Current Position',
    title: 'Sales Executive & Key Account Manager',
    org: 'Be-Up Tech Agency (Betopia Group), Dhaka',
    overview:
      'Primary commercial steward for key technology client accounts at Be-Up Tech Agency (Betopia Group), driving new B2B acquisition, internal delivery coordination, and agency pipeline reporting.',
    deliverables: [
      'Manage a portfolio of key client accounts, serving as the primary point of contact for relationship management and account growth.',
      'Drive new business development initiatives, identifying opportunities and converting leads into long-term clients.',
      'Coordinate with internal teams to ensure timely delivery of services and high client satisfaction.',
      'Support sales strategy, pipeline management, and reporting for the agency’s client base.',
    ],
    tags: [
      'Key Account Management',
      'Business Development',
      'Client Retention',
      'Pipeline Reporting',
      'Cross-Functional Coordination',
    ],
  },
  bansdoc: {
    key: 'bansdoc',
    period: 'Dec 2019 – Apr 2020 · Institutional Foundation',
    title: 'Intern, Documentation & Library Services',
    org: 'BANSDOC / Dhaka University Library',
    overview:
      'Hands-on institutional training in archive governance, records organization, digital cataloguing standards, and accessible information retrieval across government and academic environments.',
    deliverables: [
      'Gained hands-on experience in archive management, records management, and information accessibility within government and academic institutions.',
      'Supported digitalization, cataloguing (MARC/OPAC), and reference services.',
    ],
    tags: [
      'Archive Management',
      'Records Management',
      'MARC / OPAC',
      'Digitalization',
      'Reference Services',
    ],
  },
};

export const VERIFIED_SKILLS: VerifiedSkill[] = [
  {
    title: 'Lead Generation',
    cat: 'revenue',
    catLabel: 'Revenue & Growth',
    icon: 'target',
    summary: 'Targeted B2B prospecting across IT & tech services.',
    detail:
      'Identifies high-potential business opportunities and systematically converts qualified leads into committed long-term clients.',
  },
  {
    title: 'Negotiation',
    cat: 'revenue',
    catLabel: 'Revenue & Growth',
    icon: 'scale',
    summary: 'Consultative terms alignment and win-win closing.',
    detail:
      'Balances client priorities with agency delivery scope through clear, analytical communication refined in University of Dhaka debate.',
  },
  {
    title: 'Cross-functional Coordination',
    cat: 'client',
    catLabel: 'Client & Operations',
    icon: 'workflow',
    summary: 'Synchronizing clients with internal delivery teams.',
    detail:
      'Aligns agency engineering, creative, and operations specialists to guarantee timely service delivery and high client satisfaction.',
  },
  {
    title: 'CRM Systems',
    cat: 'systems',
    catLabel: 'Information & Systems',
    icon: 'database',
    summary: 'Organized deal stages, contacts & account history.',
    detail:
      'Maintains clean customer relationship databases to power accurate pipeline visibility, follow-ups, and agency reporting.',
  },
  {
    title: 'Documentation & Records Management',
    cat: 'systems',
    catLabel: 'Information & Systems',
    icon: 'folder-archive',
    summary: 'Structured records governance and archival accuracy.',
    detail:
      'Applies University of Dhaka Information Science and BANSDOC archiving rigor to keep client briefs, contracts, and records audit-ready.',
  },
  {
    title: 'MS Office (Word, Excel, PowerPoint)',
    cat: 'systems',
    catLabel: 'Information & Systems',
    icon: 'file-spreadsheet',
    summary: 'Executive proposals, pipeline sheets & pitch decks.',
    detail:
      'Builds crisp client proposals, structured Excel sales trackers, and compelling executive presentations.',
  },
];

export const EXECUTIVE_SHOWCASES: ExecutiveShowcase[] = [
  {
    id: 'key-account-growth',
    eyebrow: '01 · Strategic Stewardship',
    title: 'Key Account Portfolio Growth',
    organization: 'Be-Up Tech Agency (Betopia Group)',
    summary:
      'Serving as primary commercial steward for strategic IT & technology accounts—protecting satisfaction, coordinating delivery, and expanding enduring client partnerships.',
    imageSrc: '/showcase/key-account-growth.jpg',
    imageAlt: 'Sculpted dark glass ascending architectural pillars with warm champagne gold rim lighting',
    tone: 'gold',
    tags: ['Key Accounts', 'Client Retention', 'IT Services'],
    targetHref: '#experience',
    ctaLabel: 'View Role Trajectory',
  },
  {
    id: 'b2b-pipeline-engine',
    eyebrow: '02 · Commercial Conversion',
    title: 'B2B Pipeline & Negotiation Architecture',
    organization: 'Business Development & Sales Operations',
    summary:
      'Structured lead qualification, consultative proposal alignment, and disciplined CRM pipeline tracking converting agency opportunities into long-term technology retainers.',
    imageSrc: '/showcase/b2b-pipeline-engine.jpg',
    imageAlt: 'Minimalist dark metallic rings and sapphire glass streams converging on a champagne gold focal sphere',
    tone: 'cyan',
    tags: ['Lead Generation', 'Consultative Sales', 'CRM Pipeline'],
    targetHref: '#contact',
    ctaLabel: 'Start a Conversation',
  },
  {
    id: 'institutional-systems',
    eyebrow: '03 · Information Governance',
    title: 'Institutional Records & Knowledge Systems',
    organization: 'BANSDOC & Dhaka University Library',
    summary:
      'Archival discipline, MARC/OPAC cataloguing, and digitalization practices applied directly to audit-ready client briefs, commercial documentation, and structured reporting.',
    imageSrc: '/showcase/institutional-systems.jpg',
    imageAlt: 'Rhythmic frosted obsidian glass archive layers illuminated by subtle champagne gold linear light',
    tone: 'cobalt',
    tags: ['MARC / OPAC', 'Digitalization', 'Records Governance'],
    targetHref: '#experience',
    ctaLabel: 'View Foundation',
  },
];

export const CORE_TECH_STACK: TechStackItem[] = [
  { name: 'CRM & Pipeline Systems', category: 'Deal Tracking', icon: 'database', accent: 'cyan' },
  { name: 'Microsoft Excel', category: 'Sales Reporting', icon: 'file-spreadsheet', accent: 'gold' },
  { name: 'Microsoft PowerPoint', category: 'Pitch Decks', icon: 'presentation', accent: 'cobalt' },
  { name: 'Microsoft Word', category: 'Executive Proposals', icon: 'file-text', accent: 'cyan' },
  { name: 'MARC / OPAC Systems', category: 'Cataloguing', icon: 'book-marked', accent: 'gold' },
  { name: 'Digital Archiving', category: 'Records Governance', icon: 'folder-archive', accent: 'cobalt' },
  { name: 'B2B Lead Intelligence', category: 'Prospecting', icon: 'target', accent: 'cyan' },
  { name: 'Pipeline Analytics', category: 'Forecasting', icon: 'bar-chart-3', accent: 'gold' },
  { name: 'Cross-Functional Workflows', category: 'Delivery Ops', icon: 'workflow', accent: 'cobalt' },
  { name: 'Key Account Frameworks', category: 'Client Retention', icon: 'handshake', accent: 'cyan' },
];

