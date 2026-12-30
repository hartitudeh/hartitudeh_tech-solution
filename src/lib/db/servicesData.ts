import type { Service, ServiceCategory } from '@/types';
import { SERVICE_FAQS } from './serviceFaqsData';

const now = new Date().toISOString();

export const SERVICE_CATEGORIES_DATA: ServiceCategory[] = [
  {
    id: 'cat-web',
    name: 'Web Development & Design',
    slug: 'web-development',
    summary:
      'Custom **business, e-commerce, school & corporate websites**, web apps, hosting, domains, security, and **CMS platforms**.',
    image: '/images/service-web.jpg',
    iconKey: 'code',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'cat-software',
    name: 'Software Development',
    slug: 'software-development',
    summary:
      '**Custom enterprise software**, desktop & mobile systems, **ERP, CRM, POS, inventory, school, hospital & payroll systems**.',
    image: '/images/service-web.jpg',
    iconKey: 'software',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'cat-mobile',
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    summary:
      'Native **Android & iOS apps**, **cross-platform mobile apps**, business, educational & e-commerce apps, and **store publishing**.',
    image: '/assets/portfolio-banking.jpg',
    iconKey: 'mobile',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'cat-branding',
    name: 'Graphics Design & Branding',
    slug: 'graphics-branding',
    summary:
      '**Logos, brand identity systems, UI/UX design**, company profiles, brochures, flyers, social creatives, and **brand guidelines**.',
    image: '/images/service-branding.jpg',
    iconKey: 'palette',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'cat-marketing',
    name: 'Digital Marketing',
    slug: 'digital-marketing',
    summary:
      '**SEO, SEM, Google & Meta Ads**, social media management, email & content marketing, and **qualified lead generation**.',
    image: '/images/about-workspace.jpg',
    iconKey: 'marketing',
    sortOrder: 5,
    published: true,
  },
  {
    id: 'cat-ai',
    name: 'AI & Automation Solutions',
    slug: 'ai-automation',
    summary:
      '**AI chatbots, website AI integration, workflow automation**, AI content/image/video/voiceover tools, and **AI business assistants**.',
    image: '/images/hero-studio.jpg',
    iconKey: 'ai',
    sortOrder: 6,
    published: true,
  },
  {
    id: 'cat-security',
    name: 'Cybersecurity & IT Security',
    slug: 'cybersecurity',
    summary:
      '**Website & network security**, auditing, vulnerability assessment, **malware removal**, backup/recovery, and **security training**.',
    image: '/images/service-consultancy.jpg',
    iconKey: 'security',
    sortOrder: 7,
    published: true,
  },
  {
    id: 'cat-network',
    name: 'Networking & IT Infrastructure',
    slug: 'networking-infrastructure',
    summary:
      '**LAN/WAN installation, wireless networks, server setup**, routers & switches, **CCTV installation**, and **access control systems**.',
    image: '/images/service-consultancy.jpg',
    iconKey: 'network',
    sortOrder: 8,
    published: true,
  },
  {
    id: 'cat-training',
    name: 'Computer Training & ICT Education',
    slug: 'computer-training',
    summary:
      'Hands-on **web, Python, JavaScript, graphics, UI/UX, Microsoft Office, cybersecurity, AI tools**, and **IT certification training**.',
    image: '/images/service-academy.jpg',
    iconKey: 'academy',
    sortOrder: 9,
    published: true,
  },
  {
    id: 'cat-cloud',
    name: 'Cloud Computing & DevOps',
    slug: 'cloud-devops',
    summary:
      '**AWS, Microsoft Azure & Google Cloud**, cloud hosting & storage, **CI/CD pipelines, Docker containerization**, and disaster recovery.',
    image: '/images/hero-studio.jpg',
    iconKey: 'cloud',
    sortOrder: 10,
    published: true,
  },
  {
    id: 'cat-consultancy',
    name: 'IT Consultancy & Support',
    slug: 'tech-consultancy',
    summary:
      '**Business technology consulting**, IT procurement, computer setup & repairs, **technical helpdesk**, and **data migration**.',
    image: '/images/service-consultancy.jpg',
    iconKey: 'consultancy',
    sortOrder: 11,
    published: true,
  },
  {
    id: 'cat-data',
    name: 'Data Management & Analytics',
    slug: 'data-analytics',
    summary:
      '**Database engineering, data cleaning & analysis, Business Intelligence**, reporting dashboards, and **Excel automation**.',
    image: '/images/service-web.jpg',
    iconKey: 'data',
    sortOrder: 12,
    published: true,
  },
  {
    id: 'cat-video',
    name: 'Video Production & Multimedia',
    slug: 'video-editing',
    summary:
      '**Promotional & corporate videos, 2D/3D animation, motion graphics**, YouTube & AI marketing videos, and **professional voiceovers**.',
    image: '/images/service-video.jpg',
    iconKey: 'video',
    sortOrder: 13,
    published: true,
  },
  {
    id: 'cat-ecommerce',
    name: 'E-commerce & Business Technology',
    slug: 'ecommerce-business-tech',
    summary:
      '**Online stores, payment gateway integration, inventory & order automation**, booking platforms, and **business workflow systems**.',
    image: '/assets/portfolio-ecommerce.jpg',
    iconKey: 'ecommerce',
    sortOrder: 14,
    published: true,
  },
  {
    id: 'cat-printing',
    name: 'Printing & Publishing',
    slug: 'printing',
    summary:
      'All kinds of **document & commercial printing**, **banners, roll-up stands, flyers, business cards, brochures & packaging**—with **doorstep delivery around Ikota, Lagos**.',
    image: '/images/service-printing.jpg',
    iconKey: 'print',
    sortOrder: 15,
    published: true,
  },
];

const RAW_SERVICES_DATA: Service[] = [
  {
    id: 'svc-web',
    categoryId: 'cat-web',
    title: 'Web Development & Design',
    slug: 'web-development',
    shortTitle: 'Web Development & Design',
    tagline:
      'High-converting **websites**, **web applications**, hosting, and **CMS platforms** engineered for speed, security, and growth.',
    intro:
      'We design, build, host, and maintain **business, corporate, school, portfolio, and e-commerce websites**—delivering fast, **SEO-ready digital platforms** tailored to your exact brand and conversion goals.',
    customerProblem:
      'Outdated, slow, or poorly structured websites lose visitors on mobile devices, weaken **brand credibility**, and fail to convert traffic into **qualified business enquiries**.',
    content:
      'At **HARTITUDEH TECH SOLUTIONS**, we handle the entire web lifecycle—from **domain registration** and **responsive UI design** to **custom web applications**, **CMS setup**, **website security**, performance optimisation, and reliable **hosting & ongoing maintenance**.',
    capabilities: [
      'Website Design and Development',
      'Business Website Development',
      'E-commerce Website Development',
      'School Management Websites',
      'Corporate Website Development',
      'Portfolio Website Development',
      'Landing Page Design',
      'Web Application Development',
      'Custom Web Solutions',
      'Website Redesign and Maintenance',
      'Website Hosting and Deployment',
      'Domain Registration',
      'Website Security and Optimization',
      'Content Management Systems (CMS)',
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile interface built to modern standards',
      'Domain, SSL security, hosting deployment, and speed optimisation',
      'Easy-to-manage Content Management System (CMS) and handover training',
      'SEO-ready metadata, clean URLs, sitemap, and enquiry conversion paths',
    ],
    exclusions: [
      'Annual third-party domain renewals and paid cloud hosting tiers are billed transparently or managed under the client’s account.',
    ],
    process: [
      { stepNumber: 1, title: 'Discover & Scope', description: 'Clarify your **goals**, target audience, site structure, and required features.' },
      { stepNumber: 2, title: 'UI/UX Architecture', description: 'Design crisp **conversion-focused layouts** and responsive navigation flows.' },
      { stepNumber: 3, title: 'Build & Integrate', description: 'Develop clean code, **CMS controls**, forms, security, and speed optimisations.' },
      { stepNumber: 4, title: 'Deploy & Maintain', description: 'Launch smoothly with **domain, SSL, hosting**, testing, and ongoing support.' },
    ],
    faqs: [
      {
        question: 'Do you handle domain registration and website hosting too?',
        answer: 'Yes. We provide complete **domain registration**, **SSL setup**, and **managed hosting & deployment** so you have one dependable partner.',
      },
      {
        question: 'Can you redesign and optimise our existing website?',
        answer: 'Absolutely. Our **website redesign, security, and performance optimisation** service upgrades older sites into fast, mobile-first platforms.',
      },
    ],
    primaryCtaLabel: 'Request a Web Quote',
    quoteServiceKey: 'Web Development & Design',
    heroImage: '/images/service-web.jpg',
    iconKey: 'code',
    sortOrder: 1,
    seo: {
      metaTitle: 'Web Development & Design Services in Lagos',
      metaDescription: 'Business websites, e-commerce, school portals, landing pages, custom web apps, hosting, and CMS by HARTITUDEH TECH SOLUTIONS.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-software',
    categoryId: 'cat-software',
    title: 'Software Development',
    slug: 'software-development',
    shortTitle: 'Software Development',
    tagline:
      'Bespoke **enterprise software**, **desktop & operational management systems**, and **business automation platforms**.',
    intro:
      'We engineer reliable **custom software**—from **Inventory, POS, School, Hospital, and Payroll Management Systems** to full **CRM, ERP, and business automation software** tailored to your operations.',
    customerProblem:
      'Relying on manual paperwork and disconnected spreadsheets leads to **human errors**, slow reporting, revenue leakage, and operational bottlenecks as your organisation grows.',
    content:
      'Our software engineers design **modular, secure, database-driven systems** tailored around how your team actually works—delivering role-based access, **real-time analytics**, clean interfaces, and dependable **long-term scalability**.',
    capabilities: [
      'Custom Software Development',
      'Desktop Application Development',
      'Mobile Application Development',
      'Enterprise Software Solutions',
      'Inventory Management Systems',
      'School Management Systems',
      'Hospital Management Systems',
      'Payroll Management Systems',
      'Point of Sale (POS) Systems',
      'Customer Relationship Management (CRM)',
      'Enterprise Resource Planning (ERP)',
      'Business Automation Software',
    ],
    deliverables: [
      'Requirements analysis, database schema, and system architecture blueprint',
      'Role-based multi-user application with clean operational dashboards',
      'Automated reporting, export tools, and secure backup procedures',
      'Staff onboarding, technical documentation, and post-launch maintenance',
    ],
    exclusions: [
      'Dedicated on-premise server hardware or third-party commercial software licences are quoted separately where required.',
    ],
    process: [
      { stepNumber: 1, title: 'Workflow Audit', description: 'Map your **operational rules**, roles, pain points, and reporting needs.' },
      { stepNumber: 2, title: 'System Design', description: 'Architect **databases, APIs, security layers**, and user-friendly screens.' },
      { stepNumber: 3, title: 'Agile Engineering', description: 'Build and test core modules iteratively with **transparent milestone demos**.' },
      { stepNumber: 4, title: 'Rollout & Support', description: 'Deploy, migrate data, train your staff, and provide **ongoing technical support**.' },
    ],
    faqs: [
      {
        question: 'Can you customise School, Hospital, POS, or Inventory software to our exact workflow?',
        answer: 'Yes. Every **enterprise and management system** is tailored around your exact roles, billing rules, and reporting structure.',
      },
    ],
    primaryCtaLabel: 'Request Software Quote',
    quoteServiceKey: 'Software Development',
    heroImage: '/images/service-web.jpg',
    iconKey: 'software',
    sortOrder: 2,
    seo: {
      metaTitle: 'Custom Software Development — ERP, CRM, POS & Management Systems',
      metaDescription: 'Custom software, desktop apps, Inventory, School, Hospital, Payroll, POS, CRM, and ERP systems engineered by HARTITUDEH TECH SOLUTIONS.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-mobile',
    categoryId: 'cat-mobile',
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    shortTitle: 'Mobile App Development',
    tagline:
      'High-performance **Android, iOS, and cross-platform mobile applications** engineered for seamless everyday use.',
    intro:
      'We build intuitive **business, e-commerce, and educational mobile apps** for **Android and iOS**, handling UI/UX design, backend APIs, **Google Play & App Store publishing**, and ongoing maintenance.',
    customerProblem:
      'Clunky, slow, or poorly designed mobile apps suffer **high uninstall rates** and poor reviews, hurting customer engagement and brand reputation.',
    content:
      'From sleek **cross-platform builds** to dedicated native experiences, we focus on **responsive performance**, offline resilience, secure authentication, **push notifications**, and smooth store submission.',
    capabilities: [
      'Android App Development',
      'iOS App Development',
      'Cross-Platform App Development',
      'Business Mobile Applications',
      'Educational Applications',
      'E-commerce Mobile Applications',
      'Mobile App Maintenance',
      'App Publishing and Deployment',
    ],
    deliverables: [
      'Interactive mobile UI/UX wireframes and design system',
      'Production Android (APK/AAB) and/or iOS builds connected to secure APIs',
      'Google Play Store and Apple App Store submission & publishing support',
      'Crash monitoring, OS compatibility updates, and maintenance options',
    ],
    exclusions: [
      'Google Play Console and Apple Developer account registration fees are paid directly under the client’s developer account for full ownership.',
    ],
    process: [
      { stepNumber: 1, title: 'Product Discovery', description: 'Define **target users**, platform strategy, core screens, and monetization/goals.' },
      { stepNumber: 2, title: 'Mobile UI/UX', description: 'Design **thumb-friendly interfaces** and interactive prototypes.' },
      { stepNumber: 3, title: 'App Engineering', description: 'Build clean frontend screens, **API integrations**, and rigorous device testing.' },
      { stepNumber: 4, title: 'Store Publishing', description: 'Deploy to **Google Play & App Store** and support post-launch updates.' },
    ],
    faqs: [
      {
        question: 'Should we build a cross-platform app or separate Android and iOS apps?',
        answer: 'For most startups and SMEs, **cross-platform development** delivers native-grade speed on both **Android and iOS** faster and more cost-effectively.',
      },
    ],
    primaryCtaLabel: 'Discuss a Mobile App',
    quoteServiceKey: 'Mobile App Development',
    heroImage: '/assets/portfolio-banking.jpg',
    iconKey: 'mobile',
    sortOrder: 3,
    seo: {
      metaTitle: 'Mobile App Development (Android, iOS & Cross-Platform)',
      metaDescription: 'Android, iOS, cross-platform, e-commerce, educational, and business mobile apps with Play Store & App Store publishing.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-branding',
    categoryId: 'cat-branding',
    title: 'Graphics Design & Branding',
    slug: 'graphics-branding',
    shortTitle: 'Graphics Design & Branding',
    tagline:
      'Iconic **logos**, **brand identities**, **UI/UX design systems**, and high-impact marketing collateral.',
    intro:
      'We craft memorable **logos, complete brand identities, company profiles, brochures, product mockups, social media graphics, flyers, banners**, and structured **brand guidelines** that command instant credibility.',
    customerProblem:
      '**Inconsistent visual branding** across business cards, social feeds, and digital products weakens customer trust before a prospect ever engages with your offer.',
    content:
      'Our creative team combines **strategic brand positioning** with disciplined typography, colour architecture, and **UI/UX craft** so every digital and print touchpoint looks cohesive, elevated, and unmistakably yours.',
    capabilities: [
      'Logo Design',
      'Brand Identity Design',
      'Business Card Design',
      'Flyer and Poster Design',
      'Banner Design',
      'Social Media Graphics',
      'Company Profile Design',
      'Brochure and Catalogue Design',
      'UI/UX Design',
      'Product Mockup Design',
      'Brand Guidelines Development',
    ],
    deliverables: [
      'Print-ready CMYK PDFs and sharp web formats (SVG, PNG, JPG)',
      'Structured Brand Guidelines covering logo rules, typography, and colours',
      'High-resolution product mockups and reusable social media templates',
      'Editable source files where included in your project scope',
    ],
    exclusions: [
      'Physical print runs or commercial stock font licences, where requested, are confirmed separately prior to production.',
    ],
    process: [
      { stepNumber: 1, title: 'Brand Discovery', description: 'Study your **audience**, market category, and brand personality.' },
      { stepNumber: 2, title: 'Visual Concepts', description: 'Present focused **creative directions** built for clarity and versatility.' },
      { stepNumber: 3, title: 'Refinement', description: 'Polish typography, proportions, and mockups through **structured reviews**.' },
      { stepNumber: 4, title: 'Master Handover', description: 'Deliver organised **web and print-ready asset kits**.' },
    ],
    faqs: [
      {
        question: 'Can you design both our UI/UX screens and our corporate brand identity?',
        answer: 'Yes. Combining **Brand Identity Design** with **UI/UX Design** guarantees seamless visual consistency across your website, apps, and print materials.',
      },
    ],
    primaryCtaLabel: 'Request a Design Quote',
    quoteServiceKey: 'Graphics Design & Branding',
    heroImage: '/images/service-branding.jpg',
    iconKey: 'palette',
    sortOrder: 4,
    seo: {
      metaTitle: 'Graphics Design, UI/UX & Brand Identity Services',
      metaDescription: 'Logo design, brand identity, company profiles, brochures, UI/UX design, product mockups, and brand guidelines.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-marketing',
    categoryId: 'cat-marketing',
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    shortTitle: 'Digital Marketing',
    tagline:
      'Data-driven **SEO, paid advertising, social media growth**, and **qualified lead generation** strategies.',
    intro:
      'We help brands grow online through **Social Media Management, Facebook & Instagram Ads, Google Ads, SEO, SEM, Email & Content Marketing**, and structured **lead-generation funnels**.',
    customerProblem:
      'Even great products stay invisible without consistent **search visibility**, targeted **ad campaigns**, and persuasive **digital brand promotion**.',
    content:
      'We pair compelling creative assets with **audience targeting**, keyword research, **conversion tracking**, and transparent campaign reporting so every marketing naira works toward **measurable business growth**.',
    capabilities: [
      'Social Media Management',
      'Social Media Advertising',
      'Facebook and Instagram Ads',
      'Google Ads Management',
      'Search Engine Optimization (SEO)',
      'Search Engine Marketing (SEM)',
      'Email Marketing',
      'Content Marketing',
      'Digital Brand Promotion',
      'Online Business Growth Strategies',
      'Lead Generation',
    ],
    deliverables: [
      'Channel audit, target audience profiling, and campaign roadmap',
      'Ad copy, creative direction, and conversion-focused landing alignment',
      'On-page & technical SEO improvements and content calendar execution',
      'Clear performance reporting covering impressions, clicks, and leads',
    ],
    exclusions: [
      'Direct media ad spend paid to Meta (Facebook/Instagram) or Google Ads is funded separately based on your chosen campaign budget.',
    ],
    process: [
      { stepNumber: 1, title: 'Growth Audit', description: 'Analyse your **market, competitors, keywords**, and current funnels.' },
      { stepNumber: 2, title: 'Campaign Strategy', description: 'Select the right mix of **SEO, paid ads, content**, and email channels.' },
      { stepNumber: 3, title: 'Launch & Optimise', description: 'Run targeted campaigns, A/B test creatives, and refine **cost-per-lead**.' },
      { stepNumber: 4, title: 'Measure & Scale', description: 'Review real **conversion metrics** and scale winning channels.' },
    ],
    faqs: [
      {
        question: 'Can you manage both our organic social media and paid Meta/Google ads?',
        answer: 'Yes. We align **organic content marketing** with **Facebook, Instagram, and Google Ads** for stronger brand recognition and lead flow.',
      },
    ],
    primaryCtaLabel: 'Grow Your Brand',
    quoteServiceKey: 'Digital Marketing',
    heroImage: '/images/about-workspace.jpg',
    iconKey: 'marketing',
    sortOrder: 5,
    seo: {
      metaTitle: 'Digital Marketing, SEO & Paid Ads Management',
      metaDescription: 'Social media management, Facebook & Instagram Ads, Google Ads, SEO, SEM, email marketing, and lead generation.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-ai',
    categoryId: 'cat-ai',
    title: 'AI & Automation Solutions',
    slug: 'ai-automation',
    shortTitle: 'AI & Automation',
    tagline:
      'Intelligent **AI chatbots**, **workflow automation**, and **AI-powered business assistants** built for modern speed.',
    intro:
      'We deploy practical **AI chatbots, website AI integrations, AI-powered customer support, business process automation**, and **AI content, image, video & voiceover solutions** that multiply team productivity.',
    customerProblem:
      'Repetitive manual customer replies, slow content production, and disconnected workflows drain hours of staff time every week and delay **customer responses**.',
    content:
      'At **HARTITUDEH TECH SOLUTIONS**, we cut through AI hype to integrate **reliable, secure AI workflows** directly into your website, CRM, and daily operations—delivering **24/7 smart assistance** and faster execution.',
    capabilities: [
      'AI Chatbot Development',
      'AI Website Integration',
      'AI-Powered Customer Support',
      'Business Process Automation',
      'AI Content Generation',
      'AI Image Generation',
      'AI Video Generation',
      'AI Voiceover Solutions',
      'AI-Powered Business Assistants',
      'Workflow Automation',
      'AI Integration into Existing Systems',
    ],
    deliverables: [
      'Custom-trained AI assistant/chatbot aligned to your business knowledge base',
      'Automated workflow pipelines connecting forms, CRM, email, and notifications',
      'Guardrails, fallback human handoff, and safe data-handling rules',
      'Team onboarding on managing and scaling your AI tools',
    ],
    exclusions: [
      'Ongoing third-party LLM API usage fees (e.g., OpenAI, Gemini, ElevenLabs) are billed transparently under the client’s API account.',
    ],
    process: [
      { stepNumber: 1, title: 'Automation Discovery', description: 'Identify **high-friction repetitive tasks** with clear ROI.' },
      { stepNumber: 2, title: 'AI Architecture', description: 'Select the right **models, guardrails, prompts**, and system connectors.' },
      { stepNumber: 3, title: 'Integration & Testing', description: 'Embed **chatbots and automated workflows** with strict accuracy checks.' },
      { stepNumber: 4, title: 'Launch & Tuning', description: 'Monitor real conversations/runs and refine responses continuously.' },
    ],
    faqs: [
      {
        question: 'Can you integrate an AI assistant into our existing website or CRM?',
        answer: 'Yes. We specialise in **AI integration into existing systems**, websites, customer support channels, and internal workflows.',
      },
    ],
    primaryCtaLabel: 'Automate With AI',
    quoteServiceKey: 'AI & Automation Solutions',
    heroImage: '/images/hero-studio.jpg',
    iconKey: 'ai',
    sortOrder: 6,
    seo: {
      metaTitle: 'AI Chatbots, Workflow Automation & Business AI Solutions',
      metaDescription: 'AI chatbot development, website AI integration, workflow automation, AI customer support, and AI media production.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-security',
    categoryId: 'cat-security',
    title: 'Cybersecurity & IT Security',
    slug: 'cybersecurity',
    shortTitle: 'Cybersecurity & IT Security',
    tagline:
      'Proactive **website & network security**, **vulnerability assessments**, and **data protection solutions**.',
    intro:
      'We safeguard businesses against modern cyber threats through **website security hardening, cybersecurity consulting, security auditing, malware removal, backup & recovery**, and **employee security training**.',
    customerProblem:
      'A single **website compromise, malware attack, phishing breach, or unbacked-up data loss** can halt operations overnight and severely damage client trust.',
    content:
      'Our security practice focuses on **practical defence-in-depth**—identifying vulnerabilities early, hardening websites and office networks, implementing **tested backup & recovery systems**, and equipping your staff to recognise threats.',
    capabilities: [
      'Website Security',
      'Cybersecurity Consulting',
      'Network Security',
      'Data Protection Solutions',
      'Security Auditing',
      'Vulnerability Assessment',
      'Malware Detection and Removal',
      'Backup and Recovery Solutions',
      'Employee Cybersecurity Training',
      'Security Monitoring',
    ],
    deliverables: [
      'Detailed vulnerability & security posture audit with prioritised remediation',
      'Hardened website/network configurations, SSL, firewalls, and access policies',
      'Malware cleanup and automated backup & disaster recovery setup',
      'Practical staff cybersecurity awareness workshop materials',
    ],
    exclusions: [
      'Third-party enterprise SIEM or paid endpoint antivirus subscriptions are scoped transparently according to seat count.',
    ],
    process: [
      { stepNumber: 1, title: 'Security Audit', description: 'Inspect **websites, endpoints, networks**, and backup hygiene.' },
      { stepNumber: 2, title: 'Risk Prioritisation', description: 'Document vulnerabilities clearly in plain business terms.' },
      { stepNumber: 3, title: 'Hardening & Cleanup', description: 'Patch gaps, remove malware, and deploy **protection & backups**.' },
      { stepNumber: 4, title: 'Monitor & Train', description: 'Establish **ongoing monitoring** and train employees on safe habits.' },
    ],
    faqs: [
      {
        question: 'My website was hacked or flagged with malware—can you help?',
        answer: 'Yes. We provide rapid **malware detection and removal**, security hardening, and clean backup restoration.',
      },
    ],
    primaryCtaLabel: 'Secure Your Systems',
    quoteServiceKey: 'Cybersecurity & IT Security',
    heroImage: '/images/service-consultancy.jpg',
    iconKey: 'security',
    sortOrder: 7,
    seo: {
      metaTitle: 'Cybersecurity, Website Security & IT Auditing Services',
      metaDescription: 'Website security, network protection, security auditing, vulnerability assessment, malware removal, and backup recovery.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-network',
    categoryId: 'cat-network',
    title: 'Networking & IT Infrastructure',
    slug: 'networking-infrastructure',
    shortTitle: 'Networking & Infrastructure',
    tagline:
      'Dependable **office networking**, **server setup**, **CCTV security**, and **access control installations**.',
    intro:
      'We design, install, and maintain reliable **LAN/WAN networks, enterprise Wi-Fi, servers, routers & switches, CCTV surveillance**, and **electronic access control systems** for offices, schools, and organisations.',
    customerProblem:
      '**Unstable Wi-Fi, messy cabling, poorly configured routers**, and weak physical security slow down teams and leave facilities vulnerable.',
    content:
      'We deliver clean, well-documented **IT infrastructure** built for uptime—combining structured **computer networking**, secure **server configuration**, high-definition **CCTV coverage**, and dependable maintenance.',
    capabilities: [
      'Computer Networking',
      'LAN and WAN Installation',
      'Network Configuration',
      'Wireless Network Setup',
      'Server Installation and Configuration',
      'Network Maintenance',
      'Router and Switch Configuration',
      'CCTV Installation',
      'Access Control Systems',
      'IT Infrastructure Setup',
    ],
    deliverables: [
      'Site survey and structured network/CCTV coverage plan',
      'Clean installation and configuration of routers, switches, access points, or servers',
      'Tested CCTV remote viewing and electronic access control setup',
      'Network diagram, credentials handover, and maintenance support',
    ],
    exclusions: [
      'Physical networking hardware, cabling materials, servers, and CCTV cameras are itemised clearly in your hardware + installation quote.',
    ],
    process: [
      { stepNumber: 1, title: 'Site Assessment', description: 'Survey your **premises, user load, coverage zones**, and security goals.' },
      { stepNumber: 2, title: 'Topology & Bill of Materials', description: 'Specify reliable **routers, switches, Wi-Fi, servers, or CCTV gear**.' },
      { stepNumber: 3, title: 'Clean Installation', description: 'Execute structured wiring, **configuration, and security hardening**.' },
      { stepNumber: 4, title: 'Testing & Handover', description: 'Stress-test connectivity/cameras and provide **maintenance options**.' },
    ],
    faqs: [
      {
        question: 'Do you set up full office IT infrastructure including Wi-Fi and CCTV?',
        answer: 'Yes. We provide turnkey **office networking, wireless setup, server installation, CCTV, and access control** across Lagos and beyond.',
      },
    ],
    primaryCtaLabel: 'Request Infrastructure Quote',
    quoteServiceKey: 'Networking & IT Infrastructure',
    heroImage: '/images/service-consultancy.jpg',
    iconKey: 'network',
    sortOrder: 8,
    seo: {
      metaTitle: 'Computer Networking, CCTV & IT Infrastructure Setup',
      metaDescription: 'LAN/WAN installation, Wi-Fi setup, server configuration, routers, switches, CCTV installation, and access control systems.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-training',
    categoryId: 'cat-training',
    title: 'Computer Training & ICT Education',
    slug: 'computer-training',
    shortTitle: 'Computer Training & ICT',
    tagline:
      'Practical, **hands-on ICT education** in **coding, design, Python, cybersecurity, AI tools**, and **Microsoft Office**.',
    intro:
      'Through our **Tech Academy & ICT Education** programmes, we empower beginners, students, professionals, and corporate teams with **real-world digital skills** across programming, design, productivity, cybersecurity, and AI.',
    customerProblem:
      'Passive video tutorials rarely build real job-ready confidence. Learners need **structured mentorship**, hands-on labs, and **guided real projects**.',
    content:
      'Whether you are starting from **Computer Appreciation & Digital Literacy** or advancing into **Full-Stack Web Development, Python, JavaScript, UI/UX, Cybersecurity, AI Tools**, or **IT Certification Preparation**, our instructors guide every step clearly.',
    capabilities: [
      'Computer Appreciation Training',
      'Web Development Training',
      'Frontend Development',
      'Backend Development',
      'Full-Stack Development',
      'Python Programming',
      'JavaScript Programming',
      'Database Management',
      'Graphics Design Training',
      'UI/UX Design Training',
      'Microsoft Office Training',
      'Digital Literacy Training',
      'Cybersecurity Training',
      'AI Tools Training',
      'Professional IT Certification Preparation',
    ],
    deliverables: [
      'Structured module-by-module curriculum tailored to learner level',
      'Instructor-led hands-on exercises and practical capstone projects',
      'Flexible in-person (Ajah, Lagos), live online, or corporate group delivery',
      'Ongoing mentorship feedback and clear next-step career guidance',
    ],
    exclusions: [
      'External third-party exam body fees for international IT certifications are paid directly to the certifying vendor.',
    ],
    process: [
      { stepNumber: 1, title: 'Track Selection', description: 'Match your **experience level and goals** to the right programme.' },
      { stepNumber: 2, title: 'Hands-On Labs', description: 'Learn core concepts through **live coding, design, or practical labs**.' },
      { stepNumber: 3, title: 'Capstone Projects', description: 'Build **portfolio-ready projects** reviewed by studio practitioners.' },
      { stepNumber: 4, title: 'Completion & Growth', description: 'Graduate with **practical capability** and next-step resources.' },
    ],
    faqs: [
      {
        question: 'Can complete beginners join your coding, design, or Microsoft Office classes?',
        answer: 'Yes. We offer **beginner-friendly tracks** from Computer Appreciation up to Full-Stack Development, Python, Cybersecurity, and AI Tools.',
      },
    ],
    primaryCtaLabel: 'Explore Tech Academy',
    quoteServiceKey: 'Computer Training & ICT Education',
    heroImage: '/images/service-academy.jpg',
    iconKey: 'academy',
    sortOrder: 9,
    seo: {
      metaTitle: 'Computer Training & ICT Education in Ajah, Lagos',
      metaDescription: 'Hands-on training in Web Development, Python, JavaScript, Graphics, UI/UX, Microsoft Office, Cybersecurity, and AI Tools.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-cloud',
    categoryId: 'cat-cloud',
    title: 'Cloud Computing & DevOps',
    slug: 'cloud-devops',
    shortTitle: 'Cloud Computing & DevOps',
    tagline:
      'Scalable **AWS, Azure & Google Cloud infrastructure**, **Docker containerization**, and **CI/CD automation**.',
    intro:
      'We architect, deploy, and manage resilient **cloud hosting, storage, server administration, CI/CD pipelines, Docker containers**, and **cloud disaster recovery** across AWS, Microsoft Azure, and Google Cloud.',
    customerProblem:
      'Manual deployments, unexpected server downtime, and unoptimised cloud bills slow engineering velocity and disrupt **customer-facing applications**.',
    content:
      'Our **Cloud & DevOps** engineers establish automated **CI/CD delivery pipelines**, containerised workloads, proactive monitoring, and **automated cloud backups** so your platforms stay fast, resilient, and cost-controlled.',
    capabilities: [
      'Cloud Hosting Solutions',
      'Cloud Storage Solutions',
      'Cloud Server Management',
      'Website Deployment',
      'AWS Cloud Services',
      'Microsoft Azure Solutions',
      'Google Cloud Solutions',
      'CI/CD Pipeline Setup',
      'Docker Containerization',
      'Server Administration',
      'Cloud Backup and Disaster Recovery',
    ],
    deliverables: [
      'Cloud architecture design across AWS, Azure, Google Cloud, or managed PaaS',
      'Automated CI/CD deployment pipeline and Dockerised application setup',
      'Server hardening, SSL automation, and uptime/error monitoring',
      'Automated cloud backup schedule and tested disaster recovery playbook',
    ],
    exclusions: [
      'Monthly cloud infrastructure consumption charges from AWS, Azure, or Google Cloud are billed directly to the client’s cloud account.',
    ],
    process: [
      { stepNumber: 1, title: 'Architecture Review', description: 'Evaluate **workloads, uptime targets, compliance**, and cloud cost.' },
      { stepNumber: 2, title: 'Provision & Containerise', description: 'Configure **cloud servers, Docker**, and secure networking.' },
      { stepNumber: 3, title: 'Automate CI/CD', description: 'Set up **zero-downtime automated builds, tests**, and rollbacks.' },
      { stepNumber: 4, title: 'Monitor & Backup', description: 'Enable **health alerts, scaling**, and automated cloud recovery.' },
    ],
    faqs: [
      {
        question: 'Which cloud providers do you support?',
        answer: 'We work across **AWS, Microsoft Azure, Google Cloud**, Vercel, and Linux VPS environments depending on your workload.',
      },
    ],
    primaryCtaLabel: 'Request Cloud Consultation',
    quoteServiceKey: 'Cloud Computing & DevOps',
    heroImage: '/images/hero-studio.jpg',
    iconKey: 'cloud',
    sortOrder: 10,
    seo: {
      metaTitle: 'Cloud Computing & DevOps Services (AWS, Azure, GCP, Docker)',
      metaDescription: 'Cloud hosting, AWS, Azure, Google Cloud, CI/CD pipelines, Docker containerization, server administration, and cloud backups.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-consultancy',
    categoryId: 'cat-consultancy',
    title: 'IT Consultancy & Support',
    slug: 'tech-consultancy',
    shortTitle: 'IT Consultancy & Support',
    tagline:
      'Dependable **business technology advisory**, **IT procurement**, **helpdesk support**, and **data migration**.',
    intro:
      'We serve as your practical **technology partner**—providing **IT consultancy, equipment procurement, computer setup & repairs, software installation, technical helpdesk support**, and seamless **data migration**.',
    customerProblem:
      'Growing teams lose valuable productivity to **unplanned IT issues**, wrong hardware purchases, messy software rollouts, and risky data transitions.',
    content:
      'Our consultancy combines **strategic IT planning** with hands-on **day-to-day technical support**, ensuring your computers, software licences, and organisational workflows run smoothly without hiring a full internal IT department.',
    capabilities: [
      'IT Consultancy',
      'Business Technology Consulting',
      'IT Equipment Procurement',
      'Computer Installation and Configuration',
      'Computer Repairs and Maintenance',
      'Software Installation',
      'Technical Support',
      'IT Helpdesk Services',
      'Data Migration',
      'Technology Infrastructure Planning',
    ],
    deliverables: [
      'Clear technology strategy and infrastructure roadmap',
      'Verified hardware procurement specifications and workstation setup',
      'Responsive remote/on-site helpdesk and preventive maintenance options',
      'Safe, verified data migration with zero-loss validation checks',
    ],
    exclusions: [
      'Replacement hardware parts or commercial software licences are quoted transparently prior to procurement.',
    ],
    process: [
      { stepNumber: 1, title: 'IT Assessment', description: 'Review your **systems, workstations, bottlenecks**, and budget.' },
      { stepNumber: 2, title: 'Actionable Plan', description: 'Present **vendor-neutral recommendations** and phased priorities.' },
      { stepNumber: 3, title: 'Setup & Migration', description: 'Configure hardware/software and execute **clean data migrations**.' },
      { stepNumber: 4, title: 'Ongoing Helpdesk', description: 'Provide reliable **technical support** and preventive maintenance.' },
    ],
    faqs: [
      {
        question: 'Can you advise on and procure the right computers and office equipment?',
        answer: 'Yes. We guide **IT equipment procurement** so you buy dependable specs that match your workload, then handle full **installation and configuration**.',
      },
    ],
    primaryCtaLabel: 'Book IT Consultation',
    quoteServiceKey: 'IT Consultancy & Support',
    heroImage: '/images/service-consultancy.jpg',
    iconKey: 'consultancy',
    sortOrder: 11,
    seo: {
      metaTitle: 'IT Consultancy, Procurement & Technical Support in Lagos',
      metaDescription: 'Business technology consulting, IT equipment procurement, computer repairs, software setup, helpdesk, and data migration.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-data',
    categoryId: 'cat-data',
    title: 'Data Management & Analytics',
    slug: 'data-analytics',
    shortTitle: 'Data & Analytics',
    tagline:
      'Turn raw operational records into **clean databases**, **Business Intelligence dashboards**, and **automated reports**.',
    intro:
      'We help organisations unlock clarity through **database design & administration, data entry & cleaning, data analysis, Business Intelligence, interactive dashboards**, and **Excel automation**.',
    customerProblem:
      'Messy spreadsheets, duplicate records, and manual weekly reports force leaders to make critical decisions **without timely, accurate numbers**.',
    content:
      'We transform fragmented data into **structured, reliable databases** and **visual reporting dashboards** that surface sales trends, operational KPIs, and automated executive insights in seconds.',
    capabilities: [
      'Database Design and Development',
      'Database Administration',
      'Data Entry Services',
      'Data Cleaning',
      'Data Analysis',
      'Business Intelligence',
      'Data Visualization',
      'Reporting Dashboard Development',
      'Excel Automation',
      'Data Management Solutions',
    ],
    deliverables: [
      'Cleaned, deduplicated, and validated datasets or relational databases',
      'Interactive BI & executive reporting dashboards (web, Power BI, or Excel)',
      'Automated Excel workbooks/macros eliminating repetitive manual work',
      'Data governance and backup documentation for your team',
    ],
    exclusions: [
      'Paid third-party BI seat licences (e.g., Power BI Pro / Tableau) are managed under the client’s account if selected.',
    ],
    process: [
      { stepNumber: 1, title: 'Data Audit', description: 'Inspect **existing spreadsheets, databases**, and reporting gaps.' },
      { stepNumber: 2, title: 'Clean & Structure', description: 'Standardise, clean, and architect **reliable data models**.' },
      { stepNumber: 3, title: 'Build Dashboards', description: 'Create clear **visualisations, KPI dashboards**, and automated reports.' },
      { stepNumber: 4, title: 'Handover & Train', description: 'Equip your team to **refresh and interpret insights** effortlessly.' },
    ],
    faqs: [
      {
        question: 'Can you automate our repetitive monthly Excel reports?',
        answer: 'Yes. Our **Excel automation** and **reporting dashboard** services turn hours of manual spreadsheet work into one-click updates.',
      },
    ],
    primaryCtaLabel: 'Request Data Solution',
    quoteServiceKey: 'Data Management & Analytics',
    heroImage: '/images/service-web.jpg',
    iconKey: 'data',
    sortOrder: 12,
    seo: {
      metaTitle: 'Data Management, Business Intelligence & Analytics Services',
      metaDescription: 'Database design, data cleaning, data analysis, BI dashboards, visualization, and Excel automation by HARTITUDEH TECH SOLUTIONS.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-video',
    categoryId: 'cat-video',
    title: 'Video Production & Multimedia',
    slug: 'video-editing',
    shortTitle: 'Video & Multimedia',
    tagline:
      'High-converting **promotional & corporate videos**, **2D/3D animation**, **AI marketing videos**, and **voiceovers**.',
    intro:
      'We produce captivating **promotional, corporate, product, and YouTube videos**, **animated explainers**, **2D/3D motion graphics**, **AI marketing videos**, and **professional voiceovers** designed to hold attention and drive action.',
    customerProblem:
      'Unpolished video clips and flat presentations get scrolled past in seconds. Modern audiences expect **crisp pacing, studio audio, motion graphics**, and sharp storytelling.',
    content:
      'From **brand launch promos** and **animated explainers** to high-output **YouTube & AI marketing campaigns**, we combine storytelling craft, **colour grading**, sound design, and multi-format exports.',
    capabilities: [
      'Promotional Video Production',
      'Corporate Video Production',
      'Animated Explainer Videos',
      'Motion Graphics',
      '2D Animation',
      '3D Animation',
      'Video Editing',
      'YouTube Video Production',
      'Product Advertisement Videos',
      'AI Marketing Video Production',
      'Professional Voiceovers',
    ],
    deliverables: [
      'Platform-ready master exports (16:9 widescreen, 9:16 Reels/Shorts, 1:1)',
      'Custom 2D/3D motion titles, lower thirds, and balanced voiceover/audio mix',
      'Structured review cut before final high-bitrate rendering',
      'Optional accessible captions/subtitles for silent autoplay feeds',
    ],
    exclusions: [
      'On-location physical camera crew travel or paid commercial music licences are scoped explicitly where requested.',
    ],
    process: [
      { stepNumber: 1, title: 'Script & Concept', description: 'Align on **message, target audience, visual style**, and platform format.' },
      { stepNumber: 2, title: 'Edit & Animate', description: 'Assemble **footage, 2D/3D animation, motion graphics**, and voiceover.' },
      { stepNumber: 3, title: 'Colour & Sound', description: 'Apply **cinematic colour grading**, audio mastering, and captions.' },
      { stepNumber: 4, title: 'Review & Export', description: 'Incorporate your notes and deliver **publish-ready master files**.' },
    ],
    faqs: [
      {
        question: 'Do you produce animated explainer videos and AI marketing ads?',
        answer: 'Yes. We create **2D/3D animated explainers**, **product ads**, and fast-turnaround **AI marketing videos** with professional voiceovers.',
      },
    ],
    primaryCtaLabel: 'Discuss a Video Project',
    quoteServiceKey: 'Video Production & Multimedia',
    heroImage: '/images/service-video.jpg',
    iconKey: 'video',
    sortOrder: 13,
    seo: {
      metaTitle: 'Video Production, 2D/3D Animation & Motion Graphics',
      metaDescription: 'Promotional & corporate videos, animated explainers, 2D/3D animation, YouTube editing, AI marketing videos, and voiceovers.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-ecommerce',
    categoryId: 'cat-ecommerce',
    title: 'E-commerce & Business Technology',
    slug: 'ecommerce-business-tech',
    shortTitle: 'E-commerce & BizTech',
    tagline:
      'End-to-end **online stores**, **payment gateway integrations**, **booking platforms**, and **order automation**.',
    intro:
      'We build revenue-ready **e-commerce stores, Paystack/Flutterwave/Stripe payment integrations, inventory & order management systems, booking & reservation platforms**, and automated **customer platforms**.',
    customerProblem:
      'Selling manually via DMs causes **missed orders, payment confusion, oversold inventory**, and limits how many customers your business can serve at once.',
    content:
      'We turn manual sales into **automated 24/7 commerce engines**—connecting sleek storefronts, **instant online payments**, live inventory sync, automated receipts, and **booking/reservation workflows**.',
    capabilities: [
      'Online Store Development',
      'Payment Gateway Integration',
      'Online Payment Solutions',
      'Inventory Automation',
      'Order Management Systems',
      'Digital Business Solutions',
      'Booking and Reservation Systems',
      'Customer Management Platforms',
      'Business Workflow Automation',
    ],
    deliverables: [
      'Conversion-optimised online store or booking/reservation portal',
      'Verified payment gateway integration (cards, bank transfer, USSD, global payments)',
      'Admin dashboard for inventory, order status, and customer records',
      'Automated order confirmations and team operational walkthrough',
    ],
    exclusions: [
      'Merchant KYC onboarding and standard payment gateway transaction fees are governed directly by the chosen payment provider.',
    ],
    process: [
      { stepNumber: 1, title: 'Commerce Blueprint', description: 'Map your **product catalogue, pricing, delivery**, and payment flow.' },
      { stepNumber: 2, title: 'Store & Checkout UX', description: 'Design **frictionless mobile shopping** and booking journeys.' },
      { stepNumber: 3, title: 'Payments & Automation', description: 'Integrate **payment gateways, inventory sync**, and order alerts.' },
      { stepNumber: 4, title: 'Test & Go Live', description: 'Run live end-to-end checkout tests and launch with full support.' },
    ],
    faqs: [
      {
        question: 'Which payment gateways can you integrate for Nigerian and international customers?',
        answer: 'We integrate **Paystack, Flutterwave, Monnify, Stripe**, and custom local/global payment solutions seamlessly.',
      },
    ],
    primaryCtaLabel: 'Launch Your Online Store',
    quoteServiceKey: 'E-commerce & Business Technology',
    heroImage: '/assets/portfolio-ecommerce.jpg',
    iconKey: 'ecommerce',
    sortOrder: 14,
    seo: {
      metaTitle: 'E-commerce Stores, Payment Gateways & Business Automation',
      metaDescription: 'Online store development, payment gateway integration, inventory & order automation, and booking/reservation systems.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
  {
    id: 'svc-printing',
    categoryId: 'cat-printing',
    title: 'Printing & Publishing',
    slug: 'printing',
    shortTitle: 'Printing & Publishing',
    tagline:
      'All kinds of **document, banner, roll-up & commercial printing**—with **fast doorstep delivery around Ikota, Lagos**.',
    intro:
      'We print **all kinds of documents, flex banners, roll-up banner stands, flyers, posters, business cards, brochures, company profiles, invitations, stickers, branded stationery**, and **packaging**—with **convenient doorstep delivery for customers around Ikota, Ajah, and Lekki, Lagos**.',
    customerProblem:
      'Blurry prints, washed-out colours, missed event deadlines, and the hassle of commuting in Lagos traffic just to pick up printed documents or banners waste valuable time and hurt your **brand impression**.',
    content:
      'At **HARTITUDEH TECH SOLUTIONS**, we combine sharp **prepress design expertise** with dependable **digital, document, and large-format printing**. Whether you need urgent **office documents bound**, **roll-up banners for an event**, or bulk **corporate marketing prints**, simply send your files online and enjoy **reliable doorstep delivery around Ikota, Lagos**.',
    capabilities: [
      'Document Printing (Colour & Black/White)',
      'Photocopy, Lamination & Spiral/Thermal Binding',
      'Large-Format Banners & Flex Prints',
      'Roll-Up Banners & Retractable Stands',
      'Flyers, Handbills & Event Posters',
      'Business Cards & Executive Stationery',
      'Brochures, Catalogues & Company Profiles',
      'Event Programmes, Invitations & Church Prints',
      'Branded Invoices, Receipts & Letterheads',
      'Stickers, Product Labels & Custom Packaging',
      'Branded Souvenirs & Promotional Materials',
      'Doorstep Delivery Around Ikota & Ajah, Lagos',
    ],
    deliverables: [
      'Prepress artwork verification (resolution, CMYK colours, margins, and bleed)',
      'Sharp, quality-inspected finished documents, banners, or print collateral',
      'Durable aluminium stand & carry bag included for Roll-Up Banner orders',
      'Fast doorstep delivery across Ikota, Ajah & nearby Lagos areas—or studio pickup',
    ],
    exclusions: [
      'Custom artwork design is scoped transparently under Graphics Design & Branding if print-ready files are not supplied.',
      'Delivery outside our Ikota / Ajah local zone is coordinated at standard dispatch rates confirmed upfront.',
    ],
    process: [
      { stepNumber: 1, title: 'Send Files & Specs', description: 'Share your **documents or artwork** via Quote form or WhatsApp with size, finish & quantity.' },
      { stepNumber: 2, title: 'Prepress & Proofing', description: 'We check **resolution, colour profile, and bleeds** so nothing prints blurry or cropped.' },
      { stepNumber: 3, title: 'Print & Finishing', description: 'Execute crisp **document, commercial, or large-format printing**, lamination, binding, or stand assembly.' },
      { stepNumber: 4, title: 'Ikota Doorstep Delivery', description: 'Quality-check every piece and **deliver right to your doorstep around Ikota, Lagos**.' },
    ],
    faqs: [],
    primaryCtaLabel: 'Request Printing Quote',
    quoteServiceKey: 'Printing & Publishing',
    heroImage: '/images/service-printing.jpg',
    iconKey: 'print',
    sortOrder: 15,
    seo: {
      metaTitle: 'Printing Services in Ikota, Ajah, Lagos — Documents, Banners & Roll-Ups',
      metaDescription: 'All kinds of printing in Ikota, Lagos: documents, binding, flex banners, roll-up banners, flyers, business cards, brochures & doorstep delivery.',
    },
    status: 'PUBLISHED',
    updatedAt: now,
  },
];

export const SERVICES_DATA: Service[] = RAW_SERVICES_DATA.map((service) => ({
  ...service,
  faqs: SERVICE_FAQS[service.slug] ?? service.faqs,
}));
