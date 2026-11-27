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

// Preserved verbatim contact, social, and resume download links
export const LINKS = {
  resumeHref: '/Mainul_Islam_Anik_Resume.pdf',
  resumeDownload: 'Mainul_Islam_Anik_Resume.pdf',
  email: 'mainul.anik.du@gmail.com',
  emailHref: 'mailto:mainul.anik.du@gmail.com',
  phoneDisplay: '+8801865-633433',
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
