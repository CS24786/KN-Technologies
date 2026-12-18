export interface ProjectItem {
  id: string;
  number: string;
  clientName: string;
  industry: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  mockupType: 'marble' | 'petrol' | 'garments' | 'cheque';
  isEditableDetails?: boolean;
  editableNote?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  iconName:
    | 'MonitorCog'
    | 'LayoutDashboard'
    | 'ScanBarcode'
    | 'GraduationCap'
    | 'Globe'
    | 'ShoppingBag'
    | 'Workflow'
    | 'Megaphone'
    | 'Wrench';
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'primary' | 'internship';
  summary: string;
  highlights: string[];
}

export const CONTACT_INFO = {
  companyName: 'KN Technologies',
  category: 'Software & Business Solutions',
  tagline: "Let's Build A Smarter Business Together!",
  heroHeadline: 'Building Technology. Empowering Businesses.',
  founderName: 'Hamza Nawaz',
  founderTitle: 'Founder & Chief Executive Officer (CEO)',
  email: 'kntechnologies.pk@gmail.com',
  whatsappNumber: '+923296469167',
  whatsappDigits: '923296469167',
  phoneNumber: '+923176121509',
  location: 'Pakistan',
  founderPhoto: '/images/hamza-nawaz.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const FOUNDER_INTRO_PARAGRAPHS = [
  'I am Hamza Nawaz, Founder and CEO of KN Technologies, a software and business solutions company focused on helping businesses simplify operations through practical technology.',
  'With hands-on experience in developing and delivering real-world client software applications, I work at the intersection of software engineering, business development and technology consulting.',
  'My approach goes beyond writing code. I personally engage with business owners, understand their operational challenges, analyze their existing workflows and propose customized digital solutions that improve efficiency and simplify everyday business operations.',
  'From requirement gathering and solution planning to development, client communication and delivery, I actively lead the process to ensure every solution addresses a real business need.',
];

export const BUSINESS_DEV_CAPABILITIES = [
  'Approaches potential business clients directly with tailored value propositions',
  'Identifies operational, billing, and management bottlenecks',
  'Analyzes manual and existing paper or spreadsheet workflows',
  'Recommends practical, right-sized software solutions',
  'Conducts client discussions and live software demonstrations',
  'Addresses business and technical questions professionally',
  'Manages requirements, proposals, and transparent project communication',
  'Leads client relationships and final business decisions',
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'kn-founder-delivery',
    role: 'Founder, CEO & Full-Stack Software Developer',
    organization: 'KN Technologies',
    period: '6+ Months Hands-On Client Delivery',
    type: 'primary',
    summary:
      'Leading end-to-end software engineering, business development, and real-world client project delivery across manufacturing, fuel retail, garments, and trading sectors.',
    highlights: [
      'Custom desktop business applications built and deployed for active commercial clients',
      'Direct client acquisition, business development, and stakeholder meetings',
      'On-site business workflow analysis and requirement gathering',
      'Software solution planning, live demonstrations, and user onboarding',
      'Full-cycle project coordination, deployment, and post-delivery support',
    ],
  },
  {
    id: 'completed-internship',
    role: 'Industry Internship (6 Weeks)',
    organization: 'Ismmart Group of Industries',
    period: 'August 2026 – September 2026 (6 Weeks)',
    type: 'internship',
    summary:
      'Completed a 6-week industry internship at Ismmart Group of Industries, gaining practical exposure to corporate operations, structured workflows, and real-world technology environments.',
    highlights: [
      'Applied core programming, SQL database, and analytical problem-solving skills in a corporate setting',
      'Observed enterprise business operations and professional team workflows',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    items: ['JavaScript', 'Python', 'C++'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'Database',
    items: ['SQLite', 'SQL', 'Dexie.js'],
  },
  {
    category: 'Desktop Development',
    items: ['Electron.js'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    category: 'Full-Stack',
    items: ['MERN Stack'],
  },
];

export const CLIENT_PROJECTS: ProjectItem[] = [
  {
    id: 'marble-factory',
    number: '01',
    clientName: 'Rana Abdullah Siddique Marble & Tiles Factory',
    industry: 'Marble & Tiles Manufacturing / Trading',
    title: 'Marble Factory & Tiles Management System',
    shortDescription:
      'A customized desktop-based management solution developed to digitize factory operations, streamline sales and billing, manage inventory and organize daily business activities.',
    fullDescription:
      'A customized desktop-based management solution developed to digitize factory operations, streamline sales and billing, manage inventory and organize daily business activities.',
    features: [
      'Customer Management',
      'Sales & Billing',
      'Inventory Management',
      'Supplier Management',
      'Purchase Management',
      'Gate Pass Management',
      'Expenses and Reports',
    ],
    technologies: ['Electron.js', 'React.js', 'JavaScript', 'Dexie.js', 'Tailwind CSS'],
    mockupType: 'marble',
  },
  {
    id: 'diyal-filling-station',
    number: '02',
    clientName: 'Diyal Filling Station',
    industry: 'Petroleum / Fuel Station',
    title: 'Petrol Pump Management System',
    shortDescription:
      'A desktop-based operational management application designed to organize fuel station activities and simplify daily meter reading and sales management.',
    fullDescription:
      'A desktop-based operational management application designed to organize fuel station activities and simplify daily meter reading and sales management.',
    features: [
      'Meter Reading Management',
      'Fuel Sales Records',
      'Daily Operational Records',
      'Reporting and Summaries',
      'Business Activity Tracking',
    ],
    technologies: ['React.js', 'Electron.js', 'JavaScript', 'Dexie.js', 'Tailwind CSS'],
    mockupType: 'petrol',
  },
  {
    id: 'panorama-garments',
    number: '03',
    clientName: 'Panorama Garments',
    industry: 'Garments / Retail Business',
    title: 'Garments Business Management System',
    shortDescription:
      'A customized desktop application developed for Panorama Garments to support its business management and operational workflow.',
    fullDescription:
      'A customized desktop application developed for Panorama Garments to support its business management and operational workflow.',
    features: [
      '[Editable: Verified module or workflow feature 1]',
      '[Editable: Verified module or workflow feature 2]',
      '[Editable: Verified module or workflow feature 3]',
    ],
    technologies: ['Desktop Application', 'Custom Business Workflow'],
    mockupType: 'garments',
    isEditableDetails: true,
    editableNote:
      'Project description and module list are structured as editable fields in src/data/companyData.ts pending verified screenshots and module documentation.',
  },
  {
    id: 'malik-mohsin-traders',
    number: '04',
    clientName: 'Malik Mohsin Traders',
    industry: 'Trading / Distribution',
    title: 'Cheque Management System',
    shortDescription:
      'A customized desktop application developed to simplify cheque preparation, organize bank accounts and maintain cheque records for business payment operations.',
    fullDescription:
      'A customized desktop application developed to simplify cheque preparation, organize bank accounts and maintain cheque records for business payment operations.',
    features: [
      'Cheque Creation',
      'Cheque History',
      'Banks & Accounts',
      'Suppliers / Parties',
      'Cheque Printing',
      'Backup Management',
    ],
    technologies: ['React', 'JavaScript', 'Electron', 'SQLite', 'Tailwind CSS'],
    mockupType: 'cheque',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-desktop',
    title: 'Custom Desktop Software Development',
    description:
      'Offline-capable, fast desktop applications engineered specifically around your daily operational workflows.',
    benefits: ['Works reliably without constant internet', 'Tailored UI for fast staff adoption'],
    iconName: 'MonitorCog',
  },
  {
    id: 'business-management',
    title: 'Business Management Systems',
    description:
      'Centralized platforms to organize customers, suppliers, purchases, expenses, and operational reporting.',
    benefits: ['Eliminates scattered paper registers', 'Clear daily operational visibility'],
    iconName: 'LayoutDashboard',
  },
  {
    id: 'pos-inventory',
    title: 'POS & Inventory Management',
    description:
      'Streamlined billing, stock tracking, and purchase management built for retail, trading, and wholesale businesses.',
    benefits: ['Accurate stock control', 'Faster counter billing & invoicing'],
    iconName: 'ScanBarcode',
  },
  {
    id: 'school-erp',
    title: 'School & Institute ERP Solutions',
    description:
      'Structured academic and administrative systems covering admissions, fee records, attendance, and reporting.',
    benefits: ['Organized student & fee records', 'Simplified administrative coordination'],
    iconName: 'GraduationCap',
  },
  {
    id: 'web-development',
    title: 'Website Development',
    description:
      'Modern, mobile-first corporate websites and web applications designed to establish credibility and convert visitors.',
    benefits: ['Fast loading on mobile networks', 'Professional brand presentation'],
    iconName: 'Globe',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Solutions',
    description:
      'Online storefronts with clean product catalogs, order workflows, and customer-friendly checkout experiences.',
    benefits: ['24/7 digital sales channel', 'Structured order & catalog management'],
    iconName: 'ShoppingBag',
  },
  {
    id: 'automation',
    title: 'Business Automation',
    description:
      'Digitizing repetitive manual calculations, record keeping, printing, and reporting tasks to save hours daily.',
    benefits: ['Reduces manual entry errors', 'Frees staff for higher-value work'],
    iconName: 'Workflow',
  },
  {
    id: 'digital-marketing',
    title: 'Social Media Marketing & Meta Ads',
    description:
      'Targeted Meta Ads campaigns and social media strategies led by our marketing leadership to drive brand visibility and leads.',
    benefits: ['Targeted local & regional reach', 'Consistent brand presence'],
    iconName: 'Megaphone',
  },
  {
    id: 'support',
    title: 'Software Maintenance & Technical Support',
    description:
      'Ongoing updates, data backup guidance, troubleshooting, and feature enhancements as your business evolves.',
    benefits: ['Dependable post-launch continuity', 'Direct access to engineering support'],
    iconName: 'Wrench',
  },
];

export const ABOUT_COMPANY = {
  description: [
    'KN Technologies is a software and business solutions company focused on transforming traditional business operations through customized digital solutions.',
    'We work closely with businesses to understand their challenges and develop practical software systems that simplify management, improve operational visibility and support business growth.',
  ],
  mission: 'To empower businesses with reliable, practical and accessible technology solutions.',
  vision:
    'To become a trusted technology partner for businesses by delivering innovative software products and digital solutions.',
  coreValues: [
    'Client-focused development',
    'Practical innovation',
    'Quality and reliability',
    'Transparency',
    'Continuous improvement',
  ],
};

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    description: "Understand the client's business, workflow and challenges.",
  },
  {
    step: '02',
    title: 'Requirements & Planning',
    description: 'Analyze requirements and design the appropriate solution.',
  },
  {
    step: '03',
    title: 'Development & Testing',
    description: 'Develop and test a customized solution.',
  },
  {
    step: '04',
    title: 'Deployment & Training',
    description: 'Deliver the software and guide the client through its usage.',
  },
  {
    step: '05',
    title: 'Support & Improvement',
    description: 'Provide maintenance and ongoing improvements.',
  },
];

export const WHY_CHOOSE_US = [
  'Direct communication with company leadership',
  'Understanding of real business operations',
  'Customized solutions instead of generic software',
  'Practical software engineering',
  'Professional project delivery',
  'Ongoing technical support',
  'Business-oriented problem solving',
];

export const LEADERSHIP_TEAM = {
  ceo: {
    name: 'Hamza Nawaz',
    role: 'Founder & Chief Executive Officer (CEO)',
    photo: '/images/hamza-nawaz.jpg',
    responsibilities: [
      'Company strategy and direction',
      'Software engineering and solution architecture',
      'Client acquisition and relationships',
      'Business development',
      'Project planning and final approvals',
      'Overall company operations',
    ],
  },
  cmo: {
    name: 'Sohaib',
    role: 'Chief Marketing Officer (CMO)',
    education: 'BS Information Technology',
    experience: 'Approximately 1 year in marketing',
    responsibilities: [
      'Social media marketing',
      'Digital marketing strategy',
      'Meta Ads management',
      'Marketing campaigns',
      'Brand visibility and lead generation',
    ],
  },
};
