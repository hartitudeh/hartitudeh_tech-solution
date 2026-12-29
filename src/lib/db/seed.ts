import type { DatabaseSchema } from '@/types';
import { hashPassword } from '@/lib/auth/crypto';
import { SERVICE_CATEGORIES_DATA, SERVICES_DATA } from './servicesData';

export function createSeedDatabase(): DatabaseSchema {
  const now = new Date().toISOString();
  const defaultOwnerEmail =
    process.env.SEED_OWNER_EMAIL || 'admin@hartitudehtech.com';
  const defaultOwnerPassword =
    process.env.SEED_OWNER_PASSWORD || 'ChangeMe@Hartitudeh2026!';

  return {
    siteSettings: {
      companyName: 'HARTITUDEH TECH SOLUTIONS',
      tagline: 'Bringing Imaginations to Life.',
      address: 'Ikota Villa Estate, Behind Mega Chicken, Ajah, Lagos, Nigeria.',
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=Ikota+Villa+Estate+Behind+Mega+Chicken+Ajah+Lagos+Nigeria',
      primaryPhone: '07083777336',
      secondaryPhone: '08139212462',
      whatsappNumber: '2347083777336',
      email: 'hartitudeh@gmail.com',
      notificationRecipient:
        process.env.NOTIFICATION_RECIPIENT_EMAIL || 'hartitudeh@gmail.com',
      businessHours: 'Monday – Friday: 9:00 AM – 6:00 PM WAT | Saturday: By Appointment',
      footerSummary:
        'A **technology and creative solutions partner** in Lagos helping individuals, businesses, and organisations transform ideas into practical **digital, visual, and print outcomes**.',
      socials: {
        instagram: '',
        linkedin: '',
        facebook: '',
        x: '',
        youtube: '',
      },
      updatedAt: now,
    },

    serviceCategories: SERVICE_CATEGORIES_DATA,

    services: SERVICES_DATA,

    projects: [
      {
        id: 'proj-1',
        title: 'Corporate Web Platform & Lead Portal',
        slug: 'corporate-web-platform-lead-portal',
        category: 'Web',
        serviceSlug: 'web-development',
        clientLabel: 'Featured Web Showcase',
        isSamplePlaceholder: true,
        summary:
          'Modern **web development architecture** demonstrating structured service pages, **fast mobile performance**, and **high-converting quote workflows**.',
        context:
          'This showcase illustrates how **HARTITUDEH TECH SOLUTIONS** engineers modern **corporate websites** for growing SMEs seeking clearer online positioning, **automated lead capture**, and manageable content workflows.',
        challenge:
          'Growing businesses often rely on static social media links or **slow brochure websites** that fail to explain capabilities clearly or capture **structured project enquiries**.',
        approach:
          'Engineered a **clean visual hierarchy** with dedicated service landing pages, accessible mobile navigation, **preselected quote forms**, and **SEO-ready structured metadata**.',
        deliverables: [
          'Responsive multi-page Next.js web architecture',
          'Service directory with preselected quote routing',
          'Mobile-first navigation & WhatsApp enquiry integration',
          'Technical SEO metadata, sitemap, and performance optimisation',
        ],
        outcomes: [
          'Clear information hierarchy and frictionless enquiry conversion path.',
          'Built to WCAG 2.2 AA accessibility and responsive multi-device standards.',
        ],
        coverImage: '/assets/portfolio-ecommerce.jpg',
        media: [
          {
            url: '/assets/portfolio-ecommerce.jpg',
            alt: 'Responsive web platform and e-commerce storefront experience',
            caption: 'Conversion-focused storefront & service platform showcase',
          },
          {
            url: '/images/service-web.jpg',
            alt: 'Modern web dashboard displayed on sleek studio laptop',
            caption: 'Responsive engineering & dashboard architecture',
          },
        ],
        featured: true,
        sortOrder: 1,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'proj-2',
        title: 'Complete Brand Identity & Stationery System',
        slug: 'complete-brand-identity-stationery-system',
        category: 'Branding',
        serviceSlug: 'graphics-branding',
        clientLabel: 'Featured Branding Showcase',
        isSamplePlaceholder: true,
        summary:
          'Cohesive **corporate visual identity system** spanning **logo architecture**, colour guidelines, **executive stationery**, and digital templates.',
        context:
          'Showcases our end-to-end **Graphics Design & Branding** deliverable system built to help ambitious organisations stand out with **instant visual authority**.',
        challenge:
          '**Disjointed visual assets** across print cards, social posts, and proposals dilute **brand recognition** and weaken prospective client confidence.',
        approach:
          'Developed a unified **geometric brand mark**, disciplined deep-navy and gold/teal colour system, **typography hierarchy**, and print-ready corporate stationery templates.',
        deliverables: [
          'Primary & secondary logo lockups (vector + web)',
          'Brand guidelines document (colour, type, clearspace)',
          'Business cards, letterheads, and company profile layout',
          'Social media creative templates',
        ],
        outcomes: [
          'Consistent visual identity across every print and digital touchpoint.',
        ],
        coverImage: '/assets/portfolio-brand.jpg',
        media: [
          {
            url: '/assets/portfolio-brand.jpg',
            alt: 'Corporate brand identity presentation and design system',
            caption: 'Brand identity architecture and visual toolkit',
          },
          {
            url: '/images/service-branding.jpg',
            alt: 'Debossed deep-navy and white corporate stationery suite',
            caption: 'Executive stationery and print guidelines book',
          },
        ],
        featured: true,
        sortOrder: 2,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'proj-3',
        title: 'Brand Launch Promo & Motion Graphics Reel',
        slug: 'brand-launch-promo-motion-graphics-reel',
        category: 'Video',
        serviceSlug: 'video-editing',
        clientLabel: 'Featured Video & Motion Showcase',
        isSamplePlaceholder: true,
        summary:
          'High-impact **promotional video production** featuring crisp pacing, **branded kinetic typography**, lower thirds, and **multi-platform exports**.',
        context:
          'Demonstrates our **Video Editing & Motion Graphics** production workflow for **product launches**, corporate spotlights, and digital ad campaigns.',
        challenge:
          'Organisations need **engaging short-form and widescreen video edits** that hold attention on busy feeds while remaining sharp and legible on **mobile screens**.',
        approach:
          'Combined tight **narrative editing**, clean audio mastering, cinematic **colour grading**, custom motion titles, and accessible on-screen captions.',
        deliverables: [
          '60-second widescreen (16:9) hero promo cut',
          '30-second vertical (9:16) social campaign adaptation',
          'Custom animated intro/outro and lower-third graphics',
        ],
        outcomes: [
          'Ready-to-publish multi-format video package tailored for social and presentation channels.',
        ],
        coverImage: '/assets/portfolio-video.jpg',
        media: [
          {
            url: '/assets/portfolio-video.jpg',
            alt: 'Promotional video post-production and editing workflow',
            caption: 'High-impact video editing and motion graphics showcase',
          },
          {
            url: '/images/service-video.jpg',
            alt: 'Color grading and timeline workstation',
            caption: 'Studio post-production colour and audio mastering suite',
          },
        ],
        featured: true,
        sortOrder: 3,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'proj-4',
        title: 'Corporate Print Collateral & Packaging Suite',
        slug: 'corporate-print-collateral-packaging-suite',
        category: 'Print',
        serviceSlug: 'printing',
        clientLabel: 'Featured Print & Publishing Showcase',
        isSamplePlaceholder: true,
        summary:
          'Precision **commercial print and packaging suite** featuring **matte-laminated brochures**, corporate profiles, menus, and **branded boxes**.',
        context:
          'Illustrates our end-to-end **prepress engineering** and **commercial print quality control** for corporate, hospitality, and event collateral.',
        challenge:
          'Ensuring **crisp typography**, accurate dark brand tones, and **durable finishing** across diverse print runs without colour drift.',
        approach:
          'Applied strict **CMYK prepress verification**, bleed proofing, and tactile **matte stock finishing** across brochures, folders, menus, and rigid packaging.',
        deliverables: [
          'Print-ready CMYK artwork & bleed proofing',
          'Matte-laminated corporate brochures and profiles',
          'Branded presentation boxes, menus, and stationery',
        ],
        outcomes: [
          'Cohesive tactile brand impression built for client meetings, retail, and flagship events.',
        ],
        coverImage: '/images/service-printing.jpg',
        media: [
          {
            url: '/images/service-printing.jpg',
            alt: 'Printed brochures, corporate stationery, and rigid packaging collateral',
            caption: 'Precision print finishing and packaging suite',
          },
        ],
        featured: true,
        sortOrder: 4,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'proj-5',
        title: 'Mobile Banking & Digital Finance App UX',
        slug: 'mobile-banking-digital-finance-app',
        category: 'Web',
        serviceSlug: 'web-development',
        clientLabel: 'Featured Mobile App Showcase',
        isSamplePlaceholder: true,
        summary:
          'Security-first **mobile application interface** engineered for **fast onboarding**, transparent transaction tracking, and **everyday reliability**.',
        context:
          'Demonstrates how **HARTITUDEH TECH SOLUTIONS** crafts intuitive **iOS & Android application interfaces** and cloud backends for modern digital services.',
        challenge:
          'Users quickly abandon **cluttered financial apps** with confusing navigation, slow screens, or unclear transaction states.',
        approach:
          'Designed a **clean component architecture**, high-contrast typography, streamlined multi-step flows, and **scalable API integration**.',
        deliverables: [
          'Cross-platform mobile UI/UX design system',
          'Interactive user flows & accessibility verification',
          'Secure REST API and cloud architecture blueprint',
        ],
        outcomes: [
          'Clear, frictionless mobile experience engineered for speed and user trust.',
        ],
        coverImage: '/assets/portfolio-banking.jpg',
        media: [
          {
            url: '/assets/portfolio-banking.jpg',
            alt: 'Mobile banking application displayed on a modern smartphone',
            caption: 'Clean mobile fintech experience and workflow architecture',
          },
        ],
        featured: false,
        sortOrder: 5,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'proj-6',
        title: 'Digital Strategy & Systems Modernisation Blueprint',
        slug: 'digital-strategy-systems-modernisation',
        category: 'Other',
        serviceSlug: 'tech-consultancy',
        clientLabel: 'Featured IT Consultancy Showcase',
        isSamplePlaceholder: true,
        summary:
          'Practical **IT consultancy engagement** mapping **automated workflows**, modern web architecture, and **team tool adoption**.',
        context:
          'Illustrates how our **IT Consultancy & Digital Solutions** team delivers clear, **vendor-neutral technical roadmaps** for growing organisations.',
        challenge:
          '**Fragmented spreadsheets**, manual enquiry tracking, and unclear vendor proposals slowed down day-to-day execution.',
        approach:
          'Conducted a **structured workflow audit** and produced a phased **digital transformation roadmap** covering web presence, enquiry routing, and staff training.',
        deliverables: [
          'Current-state technical & UX audit report',
          'Phased implementation roadmap and architecture diagram',
          'Security hygiene & backup recommendations',
        ],
        outcomes: [
          'Clear, actionable technology plan aligned with real operational priorities.',
        ],
        coverImage: '/images/service-consultancy.jpg',
        media: [
          {
            url: '/images/service-consultancy.jpg',
            alt: 'Technology consultants reviewing system architecture diagrams in a modern boardroom',
            caption: 'Architecture mapping and digital transformation advisory session',
          },
        ],
        featured: false,
        sortOrder: 6,
        status: 'PUBLISHED',
        createdAt: now,
        updatedAt: now,
      },
    ],

    courses: [
      {
        id: 'course-web',
        title: 'Coding & Modern Web Development',
        slug: 'coding-web-development',
        summary:
          'Learn how to design, build, and publish **responsive websites from scratch** using **HTML, CSS, JavaScript**, and modern project workflows.',
        description:
          'A practical, **beginner-friendly programme** built around **hands-on coding exercises** and guided real-world projects. Learners move step-by-step from foundational web structure and **responsive styling** to interactive **JavaScript interfaces** and deployment fundamentals.',
        level: 'Beginner to Intermediate',
        duration: '8 – 12 Weeks (Schedule confirmed per intake)',
        format: 'Hands-on Instructor-Led Classes & Guided Projects',
        deliveryMode: 'Hybrid (Ajah & Online)',
        prerequisites: 'Basic computer literacy and a laptop. No prior coding experience required.',
        intake: 'Next cohort dates confirmed upon enquiry',
        fee: 'Fee confirmed on enquiry (Owner-approved cohort schedule)',
        feeApproved: false,
        requiredTools: [
          'Personal laptop (Windows, macOS, or Linux)',
          'VS Code (free code editor)',
          'Modern web browser (Chrome or Edge)',
          'Reliable internet access for live online sessions',
        ],
        outcomes: [
          'Build clean, mobile-responsive multi-page websites using semantic HTML and modern CSS',
          'Add interactive UI behaviour and form validation with JavaScript',
          'Understand version control basics with Git and publish projects online',
          'Complete a structured capstone website project for your personal portfolio',
        ],
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Web Foundations & Semantic HTML',
            topics: [
              'How the web works (domains, browsers, hosting)',
              'Document structure, accessibility basics, forms, and media',
            ],
          },
          {
            weekOrUnit: 'Module 2',
            title: 'Modern CSS, Flexbox, Grid & Responsive Design',
            topics: [
              'Typography, spacing, colour systems, and reusable layouts',
              'Designing cleanly for mobile phones, tablets, and desktops',
            ],
          },
          {
            weekOrUnit: 'Module 3',
            title: 'JavaScript Fundamentals & DOM Interactivity',
            topics: [
              'Variables, functions, arrays, events, and interactive components',
              'Working with forms, dynamic filtering, and APIs',
            ],
          },
          {
            weekOrUnit: 'Module 4',
            title: 'Capstone Project & Deployment',
            topics: [
              'Planning, building, reviewing, and publishing a real portfolio site',
              'Next steps for frameworks like React and Next.js',
            ],
          },
        ],
        faqs: [
          {
            question: 'Do I need previous programming experience to enrol?',
            answer:
              'No. The curriculum starts from **core web fundamentals** and builds gradually with **guided hands-on exercises**.',
          },
          {
            question: 'How do I confirm tuition fees and the next start date?',
            answer:
              'Submit the **course interest form** and our Academy team will share the current **approved intake calendar**, schedule options, and tuition details.',
          },
        ],
        coverImage: '/images/service-web.jpg',
        featured: true,
        sortOrder: 1,
        status: 'PUBLISHED',
        updatedAt: now,
      },
      {
        id: 'course-graphics',
        title: 'Graphics Design & Visual Branding',
        slug: 'graphics-design-branding',
        summary:
          'Master **visual hierarchy**, **typography**, layout, **logo fundamentals**, and social media design through practical studio briefs.',
        description:
          'Designed for **aspiring designers, entrepreneurs, and creatives** who want to produce crisp, **professional visuals for digital campaigns and commercial print** without relying on generic templates.',
        level: 'Beginner',
        duration: '6 – 8 Weeks (Schedule confirmed per intake)',
        format: 'Practical Studio Workshops & Portfolio Critiques',
        deliveryMode: 'Hybrid (Ajah & Online)',
        prerequisites: 'Basic computer usage. No prior design background required.',
        intake: 'Next cohort dates confirmed upon enquiry',
        fee: 'Fee confirmed on enquiry (Owner-approved cohort schedule)',
        feeApproved: false,
        requiredTools: [
          'Laptop capable of running design tools',
          'CorelDRAW / Adobe Photoshop / Illustrator or Figma (guided during onboarding)',
        ],
        outcomes: [
          'Apply core principles of colour, contrast, alignment, and typography',
          'Design professional flyers, social media creatives, business cards, and posters',
          'Prepare artwork correctly for both web display and commercial printing',
          'Build a starter portfolio of practical brand and campaign pieces',
        ],
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Design Principles & Typography Mastery',
            topics: [
              'Visual hierarchy, grids, spacing, and colour psychology',
              'Pairing fonts cleanly for corporate and creative briefs',
            ],
          },
          {
            weekOrUnit: 'Module 2',
            title: 'Social Media & Marketing Creatives',
            topics: [
              'Designing flyers, event posters, and high-clarity social carousels',
              'Photo composition, masking, and clean layout balancing',
            ],
          },
          {
            weekOrUnit: 'Module 3',
            title: 'Logo Basics, Brand Identity & Print Prep',
            topics: [
              'Vector mark construction, stationery layout, and CMYK bleed setup',
              'Presenting design concepts professionally',
            ],
          },
        ],
        faqs: [
          {
            question: 'Will we work on practical projects during the class?',
            answer:
              'Yes. Every module includes **real-style design assignments** reviewed with **actionable studio feedback**.',
          },
        ],
        coverImage: '/images/service-branding.jpg',
        featured: true,
        sortOrder: 2,
        status: 'PUBLISHED',
        updatedAt: now,
      },
      {
        id: 'course-video',
        title: 'Video Editing & Motion Graphics',
        slug: 'video-editing-motion-graphics',
        summary:
          'Learn structured **video editing**, **audio cleanup**, **colour refinement**, and clean **motion titles** for social media, events, and brands.',
        description:
          'A **hands-on editing programme** teaching creators, media volunteers, and aspiring editors how to turn **raw video clips** into engaging, **professional stories** with modern editing workflows.',
        level: 'Beginner to Intermediate',
        duration: '6 – 8 Weeks (Schedule confirmed per intake)',
        format: 'Hands-on Editing Labs & Project Reviews',
        deliveryMode: 'In-Person (Ajah, Lagos)',
        prerequisites: 'Basic computer familiarity; a mid-range laptop is recommended for practice.',
        intake: 'Next cohort dates confirmed upon enquiry',
        fee: 'Fee confirmed on enquiry (Owner-approved cohort schedule)',
        feeApproved: false,
        requiredTools: [
          'Laptop with recommended RAM/storage for video editing',
          'Industry-standard editing software (guided during onboarding)',
        ],
        outcomes: [
          'Organise raw footage and assemble crisp, well-paced video timelines',
          'Clean dialogue audio, balance background music, and apply consistent colour correction',
          'Create branded lower thirds, animated titles, and vertical social exports',
        ],
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Editing Workflow & Storytelling Pacing',
            topics: ['Project setup, timeline organisation, B-roll, and rhythm cutting'],
          },
          {
            weekOrUnit: 'Module 2',
            title: 'Audio Mixing, Captions & Colour Basics',
            topics: ['Voice clarity, sound levels, LUTs, and balanced colour grading'],
          },
          {
            weekOrUnit: 'Module 3',
            title: 'Motion Graphics & Multi-Platform Export',
            topics: ['Keyframing titles, intros/outros, and 16:9 / 9:16 export presets'],
          },
        ],
        faqs: [
          {
            question: 'Is this suitable for church or organisational media teams?',
            answer:
              'Yes. Many learners join to strengthen **media production workflows** for businesses, personal brands, schools, and **church media departments**.',
          },
        ],
        coverImage: '/images/service-video.jpg',
        featured: true,
        sortOrder: 3,
        status: 'PUBLISHED',
        updatedAt: now,
      },
      {
        id: 'course-office',
        title: 'Microsoft Office & Digital Workplace Skills',
        slug: 'microsoft-office-digital-productivity',
        summary:
          'Build confident workplace proficiency in **Microsoft Word, Excel, PowerPoint**, email etiquette, and **cloud collaboration tools**.',
        description:
          'An approachable **practical course** for students, job seekers, administrative staff, and small business owners who want to work faster and produce **polished documents, spreadsheets, and executive presentations**.',
        level: 'Beginner',
        duration: '4 – 6 Weeks (Schedule confirmed per intake)',
        format: 'Guided Lab Exercises & Practical Workplace Scenarios',
        deliveryMode: 'Hybrid (Ajah & Online)',
        prerequisites: 'No prior experience required; ideal for beginners.',
        intake: 'Next cohort dates confirmed upon enquiry',
        fee: 'Fee confirmed on enquiry (Owner-approved cohort schedule)',
        feeApproved: false,
        requiredTools: ['Laptop or desktop with Microsoft Office / Google Workspace access'],
        outcomes: [
          'Format structured reports, proposals, and letters cleanly in Microsoft Word',
          'Use formulas, charts, sorting, and practical tables in Microsoft Excel',
          'Design clear, engaging business and academic presentations in PowerPoint',
        ],
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Professional Document Formatting (Word)',
            topics: ['Styles, headers, tables, page layout, and PDF exporting'],
          },
          {
            weekOrUnit: 'Module 2',
            title: 'Practical Spreadsheets & Data Essentials (Excel)',
            topics: ['Core formulas, budgeting sheets, filtering, and basic charts'],
          },
          {
            weekOrUnit: 'Module 3',
            title: 'Presentations & Cloud Collaboration (PowerPoint & Drive)',
            topics: ['Slide hierarchy, clean visual decks, and cloud file sharing'],
          },
        ],
        faqs: [
          {
            question: 'Can organisations enrol multiple staff members together?',
            answer:
              'Yes. Contact us through the **Academy registration form** or **Consultancy page** to arrange a tailored **group workshop**.',
          },
        ],
        coverImage: '/images/service-academy.jpg',
        featured: false,
        sortOrder: 4,
        status: 'PUBLISHED',
        updatedAt: now,
      },
      {
        id: 'course-packaging',
        title: 'Brand Identity & Packaging Workshop',
        slug: 'branding-packaging-workshop',
        summary:
          'A focused practical workshop covering **brand systems**, **product packaging dielines**, label hierarchy, and **print-ready production**.',
        description:
          'Ideal for **designers and product-based entrepreneurs** looking to elevate how physical products and **corporate brands** are presented in competitive retail and online markets.',
        level: 'Intermediate',
        duration: '4 Weeks (Focused Workshop)',
        format: 'Project-Based Studio Workshop',
        deliveryMode: 'Hybrid (Ajah & Online)',
        prerequisites: 'Basic familiarity with graphic design software is helpful.',
        intake: 'Next workshop dates confirmed upon enquiry',
        fee: 'Fee confirmed on enquiry (Owner-approved cohort schedule)',
        feeApproved: false,
        requiredTools: ['Laptop with vector/layout design software'],
        outcomes: [
          'Translate brand positioning into coherent visual identity guidelines',
          'Structure label hierarchy, dielines, and print-safe packaging files',
          'Create clean visual mockups for client or retail presentation',
        ],
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Brand Systems & Visual Consistency',
            topics: ['Grid discipline, colour standards, and brand application rules'],
          },
          {
            weekOrUnit: 'Module 2',
            title: 'Packaging Structure, Dielines & Prepress',
            topics: ['Dimensions, bleeds, regulatory/product copy hierarchy, and mockups'],
          },
        ],
        faqs: [
          {
            question: 'Who benefits most from this workshop?',
            answer:
              '**Developing graphic designers** and **SME product founders** who want packaging that prints accurately and stands out clearly on shelves.',
          },
        ],
        coverImage: '/images/service-printing.jpg',
        featured: false,
        sortOrder: 5,
        status: 'PUBLISHED',
        updatedAt: now,
      },
    ],

    articles: [
      {
        id: 'art-1',
        title: 'What Every Growing Business in Lagos Should Prepare Before Building a Website',
        slug: 'what-businesses-in-lagos-should-prepare-before-building-a-website',
        excerpt:
          'A practical checklist covering **business goals**, **service positioning**, **content readiness**, and **conversion paths** so your web development project launches smoothly.',
        body: [
          'Launching a **business website** is one of the highest-leverage investments an SME or organisation can make—yet many projects stall not because of technology, but because **core decisions were left unclear** before development began.',
          'First, define the **primary job of your website**. Is it generating **qualified project quotes**, showcasing a service catalogue, capturing **course registrations**, or enabling online purchases? Every page should guide visitors toward one clear primary action rather than overwhelming them with competing links.',
          'Second, organise **accurate service descriptions**, verified contact details, and **authentic visuals** early. Real photos of your workspace, products, or approved client deliverables build far stronger trust than generic stock images.',
          'Third, plan for **mobile users first**. A large share of visitors across Lagos and Nigeria discover businesses on smartphones over variable mobile networks. **Clean typography**, lightweight images, fast page loads, and an accessible **WhatsApp contact route** make a measurable difference.',
          'Finally, ensure you retain clear ownership of your **domain, hosting, and content management workflow** so your team can publish updates easily after launch.',
        ],
        category: 'Web Development',
        author: 'HARTITUDEH Editorial Team',
        authorRole: 'Technology & Digital Solutions',
        readTime: '4 min read',
        coverImage: '/images/service-web.jpg',
        seo: {
          metaTitle: 'Preparing for Web Development in Lagos: A Practical Business Checklist',
          metaDescription:
            'Key steps businesses in Lagos should prepare before commissioning a website—goals, content, mobile readiness, and conversion clarity.',
        },
        status: 'PUBLISHED',
        publishedAt: '2026-12-12T09:00:00.000Z',
        updatedAt: now,
      },
      {
        id: 'art-2',
        title: 'Why Cohesive Branding & Print Quality Matter for SMEs and Organisations',
        slug: 'why-cohesive-branding-and-print-quality-matter',
        excerpt:
          'How consistent **logos, typography, social creatives, and commercial print finishes** work together to build **immediate credibility** online and in person.',
        body: [
          'Customers form an impression of your organisation in seconds—whether they encounter your **Instagram post**, open your **company profile PDF**, or receive your **business card** at an event in Lagos.',
          'When your logo proportions shift across flyers, colours clash between digital and printed brochures, or layouts feel overcrowded, prospects unconsciously question the **reliability of your service**.',
          'A **cohesive brand identity** solves this by establishing a simple, repeatable system: **defined primary and neutral colours**, readable typography, consistent spacing, and **proper prepress preparation** before materials go to print.',
          'Combining **digital brand design** with knowledgeable **print supervision** prevents costly colour shifts and low-resolution errors, ensuring your physical collateral matches the polish of your digital presence.',
        ],
        category: 'Branding & Print',
        author: 'HARTITUDEH Editorial Team',
        authorRole: 'Creative & Visual Systems',
        readTime: '3 min read',
        coverImage: '/images/service-branding.jpg',
        seo: {
          metaTitle: 'Why Cohesive Branding & Print Quality Matter for Growing Brands',
          metaDescription:
            'Learn how consistent graphic design, brand guidelines, and accurate prepress printing strengthen business trust.',
        },
        status: 'PUBLISHED',
        publishedAt: '2026-12-18T10:30:00.000Z',
        updatedAt: now,
      },
      {
        id: 'art-3',
        title: 'Starting a Practical Tech Skill Journey: Choosing Between Coding, Design & Video',
        slug: 'choosing-between-coding-design-and-video-editing',
        excerpt:
          'A clear, honest guide for **students and career starters** exploring **practical digital skills training** in Ajah, Lagos.',
        body: [
          'Many beginners want to build **marketable digital skills** but feel paralysed by hype or overly complex roadmaps. The best starting point is choosing one **practical craft** aligned with how you naturally like to solve problems.',
          'If you enjoy **logical structure**, building interactive tools, and understanding how websites work under the hood, **Web Development** offers a rewarding foundation. Start with **HTML, CSS, and JavaScript fundamentals** before jumping into advanced frameworks.',
          'If you notice **visual detail**, typography, layout balance, and brand storytelling, **Graphics Design & Branding** lets you create tangible creative work quickly.',
          'If pacing, sound, storytelling, and visual motion energise you, **Video Editing & Motion Graphics** is in steady demand across businesses, creators, schools, and media teams.',
          'Whichever path you select, **consistent hands-on practice and real projects**—rather than passive tutorials alone—are what turn interest into lasting capability.',
        ],
        category: 'Tech Academy',
        author: 'HARTITUDEH Tech Academy',
        authorRole: 'Training & Skills Development',
        readTime: '4 min read',
        coverImage: '/images/service-academy.jpg',
        seo: {
          metaTitle: 'Technology Training in Lagos: Choosing Coding, Design, or Video Editing',
          metaDescription:
            'A beginner-friendly guide from HARTITUDEH Tech Academy on choosing the right practical digital skill track.',
        },
        status: 'PUBLISHED',
        publishedAt: '2026-12-22T11:00:00.000Z',
        updatedAt: now,
      },
      {
        id: 'art-4',
        title: 'Five Questions to Ask Before Investing in Custom Software or Digital Tools',
        slug: 'five-questions-before-investing-in-custom-software',
        excerpt:
          'Practical **IT consultancy advice** to help founders and organisations avoid overbuilding and align **technology with real operational needs**.',
        body: [
          'Before committing budget to **custom software** or a suite of subscriptions, step back and map the **actual workflow bottleneck** you want to solve.',
          'Ask: 1) What **manual step** costs our team the most time or causes the most errors today? 2) Can an existing reliable tool solve **80% of this cleanly**, or do we genuinely need bespoke software?',
          '3) Who on our team will own **updates and daily administration** after launch? 4) How will our data be **backed up, secured, and exported** if our needs evolve?',
          '5) What does a sensible **Phase One launch** look like so we deliver value quickly instead of waiting months for unused features?',
          'Working with a **transparent technology partner** helps you invest deliberately and scale smoothly.',
        ],
        category: 'IT Consultancy',
        author: 'HARTITUDEH Editorial Team',
        authorRole: 'Digital Strategy & Advisory',
        readTime: '4 min read',
        coverImage: '/images/service-consultancy.jpg',
        seo: {
          metaTitle: 'Five Questions Before Investing in Custom Software or Digital Tools',
          metaDescription:
            'Objective IT consultancy guidance for founders and SMEs evaluating custom software and workflow digitisation.',
        },
        status: 'PUBLISHED',
        publishedAt: '2026-12-26T08:45:00.000Z',
        updatedAt: now,
      },
    ],

    testimonials: [
      {
        id: 'test-draft-1',
        customerName: 'Awaiting Approved Client Attribution',
        roleCompany: 'Draft Entry — Publish After Written Permission',
        quote:
          'Add real, owner-approved client testimonials through the Admin CMS after confirming written permission for attribution.',
        serviceContext: 'CMS Readiness Note',
        permissionConfirmed: false,
        isPlaceholder: true,
        status: 'DRAFT',
        createdAt: now,
      },
    ],

    courseEnquiries: [],
    contactEnquiries: [],

    adminUsers: [
      {
        id: 'usr-owner-1',
        name: 'Business Owner',
        email: defaultOwnerEmail,
        passwordHash: hashPassword(defaultOwnerPassword),
        role: 'OWNER',
        active: true,
        createdAt: now,
        lastLogin: null,
      },
      {
        id: 'usr-admin-1',
        name: 'Operations Admin',
        email: 'operations@hartitudehtech.com',
        passwordHash: hashPassword('Admin@Hartitudeh2026!'),
        role: 'ADMIN',
        active: true,
        createdAt: now,
        lastLogin: null,
      },
      {
        id: 'usr-editor-1',
        name: 'Content Editor',
        email: 'editor@hartitudehtech.com',
        passwordHash: hashPassword('Editor@Hartitudeh2026!'),
        role: 'EDITOR',
        active: true,
        createdAt: now,
        lastLogin: null,
      },
    ],

    auditLogs: [
      {
        id: 'log-seed-1',
        actorId: 'system',
        actorEmail: 'system@hartitudehtech.com',
        actorRole: 'OWNER',
        action: 'SYSTEM_SEED',
        entity: 'Database',
        entityId: 'initial',
        summary: 'Initialized HARTITUDEH TECH SOLUTIONS CMS database with editorial-emphasis copy.',
        createdAt: now,
      },
    ],
  };
}
