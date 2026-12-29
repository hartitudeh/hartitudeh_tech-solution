export type TeamDepartment =
  | 'Leadership'
  | 'Engineering & Cloud'
  | 'Design & Media'
  | 'AI, Data & Security'
  | 'Tech Academy';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  image: string;
  modalImage: string;
  isFounder?: boolean;
  isRoleProfile?: boolean;
  shortBio: string;
  fullBio: string[];
  quote: string;
  skills: string[];
  divisionsLed: string[];
  quoteServiceParam: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    github?: string;
    facebook?: string;
    website?: string;
    handle?: string;
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-pelumi',
    name: 'Adeyemi Pelumi Obaloluwa',
    role: 'Founder & Chief Executive Officer',
    department: 'Leadership',
    image: '/assets/ceo-pelumi.jpg',
    modalImage: '/assets/team-founder-alt.jpg',
    isFounder: true,
    shortBio:
      'Visionary **technology strategist & entrepreneur** leading **HARTITUDEH TECH SOLUTIONS** to deliver high-impact software, design, AI, and digital skills across Africa and global markets.',
    fullBio: [
      '**Adeyemi Pelumi Obaloluwa** founded **HARTITUDEH TECH SOLUTIONS** with a clear purpose: to give individuals, startups, SMEs, and organisations one dependable partner capable of turning bold imaginations into **scalable digital products and commanding brands**.',
      'Combining hands-on technical strategy with relentless delivery standards, he oversees multidisciplinary execution across **14 specialized technology divisions**—serving clients across **22+ Nigerian states and 10+ global markets** while mentoring the next generation of African tech innovators through the **HARTITUDEH Tech Academy**.',
    ],
    quote:
      'Every great innovation begins with an imagination—our craft is turning that vision into dependable technology that creates lasting impact.',
    skills: [
      'Digital Strategy',
      'Enterprise Architecture',
      'Product Vision',
      'Tech Leadership',
      'ICT Mentorship',
    ],
    divisionsLed: ['Executive Vision & Client Partnerships', 'IT Consultancy & Support'],
    quoteServiceParam: 'IT Consultancy & Support',
    socials: {
      linkedin: 'https://linkedin.com/in/adeyemi-pelumi-obaloluwa',
      twitter: 'https://twitter.com/hartitudehtech',
      youtube: 'https://youtube.com/@hartitudeh',
      instagram: 'https://instagram.com/hartitudehempire',
      facebook: 'https://facebook.com/hartitudehempire',
      website: 'https://hartitudehempire.com',
      handle: '@hartitudehtech',
    },
  },
  {
    id: 'lead-software',
    name: 'Tunde Ogunleye',
    role: 'Principal Software & Web Architect',
    department: 'Engineering & Cloud',
    image: '/assets/team-software.jpg',
    modalImage: '/assets/team-software-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Architects **high-speed web platforms**, **custom ERP/CRM/POS systems**, and automated **AWS, Azure & Docker cloud infrastructure** built for long-term scale.',
    fullBio: [
      'Directs engineering quality across **Web Development & Design**, **Custom Software Development**, and **Cloud Computing & DevOps**—ensuring every codebase is cleanly typed, secure, and resilient under real-world traffic.',
      'Specialises in turning complex operational workflows (schools, hospitals, inventory, payroll, and corporate portals) into **intuitive, maintainable software systems** with zero-downtime CI/CD delivery.',
    ],
    quote:
      'Great engineering disappears into effortless speed, rock-solid reliability, and clean architecture that scales without friction.',
    skills: [
      'Next.js & TypeScript',
      'Enterprise ERP & POS',
      'Cloud & Docker DevOps',
      'API Architecture',
      'Database Design',
    ],
    divisionsLed: [
      'Web Development & Design',
      'Software Development',
      'Cloud Computing & DevOps',
    ],
    quoteServiceParam: 'Software Development',
    socials: {
      github: 'https://github.com/hartitudehtech',
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      twitter: 'https://twitter.com/hartitudehtech',
      handle: '@hartitudehtech.dev',
    },
  },
  {
    id: 'lead-mobile',
    name: 'Chukwudi Okafor',
    role: 'Mobile & E-Commerce Engineering Lead',
    department: 'Engineering & Cloud',
    image: '/assets/team-mobile.jpg',
    modalImage: '/assets/team-mobile-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Engineers smooth **Android, iOS & cross-platform mobile apps**, **online stores**, **payment gateway integrations**, and automated **booking & order systems**.',
    fullBio: [
      'Leads end-to-end delivery across **Mobile App Development** and **E-commerce & Business Technology**, taking ideas from interactive prototypes to polished **Google Play and Apple App Store launches**.',
      'Focuses obsessively on **mobile checkout conversion**, resilient API sync, Paystack/Flutterwave/Stripe payment reliability, and automated inventory & customer order experiences.',
    ],
    quote:
      'Mobile products win when every tap feels instant, every payment builds confidence, and every flow removes friction.',
    skills: [
      'Android & iOS Apps',
      'Cross-Platform Mobile',
      'Payment Gateways',
      'Order Automation',
      'App Store Publishing',
    ],
    divisionsLed: ['Mobile App Development', 'E-commerce & Business Technology'],
    quoteServiceParam: 'Mobile App Development',
    socials: {
      github: 'https://github.com/hartitudehtech',
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      twitter: 'https://twitter.com/hartitudehtech',
      instagram: 'https://instagram.com/hartitudehempire',
      handle: '@hartitudehtech.apps',
    },
  },
  {
    id: 'lead-design',
    name: 'Amina Yusuf',
    role: 'Creative Director — Branding & UI/UX',
    department: 'Design & Media',
    image: '/assets/team-creative.jpg',
    modalImage: '/assets/team-creative-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Shapes **iconic brand identities**, **conversion-driven UI/UX design systems**, **company profiles**, product mockups, and disciplined **brand guidelines**.',
    fullBio: [
      'Stewards visual craft across **Graphics Design & Branding** and digital product interfaces—combining strategic positioning with crisp typography, colour harmony, and print-ready precision.',
      'Ensures every client touchpoint—from logos and pitch profiles to responsive web and mobile interfaces—communicates **instant authority and visual consistency**.',
    ],
    quote:
      'Design is not decoration—it is structured clarity that earns trust before a single word is read.',
    skills: [
      'Brand Identity Systems',
      'UI/UX Design',
      'Logo & Guidelines',
      'Company Profiles',
      'Product Mockups',
    ],
    divisionsLed: ['Graphics Design & Branding'],
    quoteServiceParam: 'Graphics Design & Branding',
    socials: {
      instagram: 'https://instagram.com/hartitudehempire',
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      twitter: 'https://twitter.com/hartitudehtech',
      facebook: 'https://facebook.com/hartitudehempire',
      handle: '@hartitudehtech.design',
    },
  },
  {
    id: 'lead-video-growth',
    name: 'Damilola Adesina',
    role: 'Head of Video, Motion & Digital Growth',
    department: 'Design & Media',
    image: '/assets/team-video.jpg',
    modalImage: '/assets/team-video-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Directs **promotional videos**, **2D/3D motion graphics**, **AI marketing videos**, and ROI-focused **SEO, Meta & Google Ads growth campaigns**.',
    fullBio: [
      'Unites cinematic storytelling under **Video Production & Multimedia** with measurable acquisition strategies under **Digital Marketing** so client brands capture attention and turn views into leads.',
      'Oversees animated explainers, corporate spotlights, YouTube production, professional voiceovers, search visibility, and high-converting paid social funnels.',
    ],
    quote:
      'Attention is earned in the first three seconds—conversion is earned when storytelling meets smart targeting.',
    skills: [
      '2D/3D Motion Graphics',
      'Video Production',
      'SEO & Google Ads',
      'Meta Ads & Funnels',
      'AI Marketing Videos',
    ],
    divisionsLed: ['Video Production & Multimedia', 'Digital Marketing'],
    quoteServiceParam: 'Video Production & Multimedia',
    socials: {
      youtube: 'https://youtube.com/@hartitudeh',
      instagram: 'https://instagram.com/hartitudehempire',
      twitter: 'https://twitter.com/hartitudehtech',
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      handle: '@hartitudehtech.media',
    },
  },
  {
    id: 'lead-ai-security',
    name: 'Chidinma Nwosu',
    role: 'AI, Data & Cybersecurity Lead',
    department: 'AI, Data & Security',
    image: '/assets/team-ai-security.jpg',
    modalImage: '/assets/team-ai-security-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Builds **AI chatbots & workflow automation**, **Business Intelligence dashboards**, **Excel automation**, and proactive **website & network cybersecurity**.',
    fullBio: [
      'Heads **AI & Automation Solutions**, **Data Management & Analytics**, and **Cybersecurity & IT Security**—helping businesses work smarter with AI while protecting sensitive data and uptime.',
      'Combines practical AI integration, SQL/BI analytics, vulnerability auditing, malware remediation, and encrypted disaster recovery into clear, business-first solutions.',
    ],
    quote:
      'Intelligent automation and disciplined security are the twin foundations of every modern, resilient organisation.',
    skills: [
      'AI Chatbots & Agents',
      'Workflow Automation',
      'Cybersecurity Audits',
      'BI & Data Dashboards',
      'Excel Automation',
    ],
    divisionsLed: [
      'AI & Automation Solutions',
      'Data Management & Analytics',
      'Cybersecurity & IT Security',
    ],
    quoteServiceParam: 'AI & Automation Solutions',
    socials: {
      github: 'https://github.com/hartitudehtech',
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      twitter: 'https://twitter.com/hartitudehtech',
      handle: '@hartitudehtech.ai',
    },
  },
  {
    id: 'lead-academy-infra',
    name: 'Ibrahim Bello',
    role: 'IT Infrastructure & Academy Director',
    department: 'Tech Academy',
    image: '/assets/team-academy-infra.jpg',
    modalImage: '/assets/team-academy-infra-alt.jpg',
    isRoleProfile: false,
    shortBio:
      'Directs **office networking, servers, CCTV & access control** alongside practical **Tech Academy hands-on training** in coding, Python, design, security & AI.',
    fullBio: [
      'Leads **Networking & IT Infrastructure**, **IT Consultancy & Support**, and **Computer Training & ICT Education**—bridging dependable on-site technology systems with real human skill development.',
      'Passionate about clear, jargon-free instruction that takes complete beginners and corporate teams from foundational digital literacy to confident real-world execution.',
    ],
    quote:
      'Technology reaches its highest value when dependable infrastructure meets empowered people who know how to wield it.',
    skills: [
      'LAN/WAN & Servers',
      'CCTV & Access Control',
      'Full-Stack & Python Training',
      'IT Procurement & Support',
      'Corporate ICT Workshops',
    ],
    divisionsLed: [
      'Computer Training & ICT Education',
      'Networking & IT Infrastructure',
      'IT Consultancy & Support',
    ],
    quoteServiceParam: 'Computer Training & ICT Education',
    socials: {
      linkedin: 'https://linkedin.com/company/hartitudeh-tech-solutions',
      youtube: 'https://youtube.com/@hartitudeh',
      instagram: 'https://instagram.com/hartitudehempire',
      facebook: 'https://facebook.com/hartitudehempire',
      handle: '@hartitudeh.academy',
    },
  },
];

export const TEAM_DEPARTMENTS: Array<'All' | TeamDepartment> = [
  'All',
  'Leadership',
  'Engineering & Cloud',
  'Design & Media',
  'AI, Data & Security',
  'Tech Academy',
];
