import type { FAQItem } from '@/types';

/**
 * Tailored 10-FAQ library per service division for HARTITUDEH TECH SOLUTIONS.
 * Supports **emphasized phrases** rendered cleanly via <RichText /> in FAQAccordion.
 */
export const SERVICE_FAQS: Record<string, FAQItem[]> = {
  'web-development': [
    {
      question: 'What types of websites do you design and build?',
      answer:
        'We build **business & corporate websites**, **e-commerce stores**, **school management portals**, **portfolio sites**, high-converting **landing pages**, and custom **web applications** tailored to your exact operational goals.',
    },
    {
      question: 'How long does it take to launch a website?',
      answer:
        'A focused business or landing-page website typically takes **2–4 weeks**, while larger **e-commerce stores, school portals, or custom web apps** take **4–10 weeks** depending on features and content readiness.',
    },
    {
      question: 'Do you handle domain registration and website hosting?',
      answer:
        'Yes. We assist with **domain registration**, **SSL security certificates**, and **managed hosting & deployment** while ensuring you retain **full legal ownership** of your domain and accounts.',
    },
    {
      question: 'Will my website work cleanly on mobile phones and slower connections?',
      answer:
        'Yes. Every website is engineered **mobile-first** with responsive layouts, **optimised modern image formats**, and fast page loads tested across Android phones, iPhones, tablets, and desktops.',
    },
    {
      question: 'Can I update text, services, or blog posts myself after launch?',
      answer:
        'Yes. We integrate an intuitive **Content Management System (CMS)** where required and provide a **practical handover session** so your team can publish updates without developer intervention.',
    },
    {
      question: 'Is Search Engine Optimization (SEO) included when you build a site?',
      answer:
        'Every build includes **foundational technical SEO**: clean URLs, unique titles and meta descriptions, XML sitemap, `robots.txt`, Open Graph previews, semantic headings, and structured data.',
    },
    {
      question: 'Can you redesign and speed up an outdated existing website?',
      answer:
        'Absolutely. Our **website redesign, security hardening, and performance optimisation** service upgrades older sites into fast, modern, conversion-ready platforms without losing your existing search equity.',
    },
    {
      question: 'How is website pricing structured?',
      answer:
        'Pricing is based transparently on **page count, custom functionality, integrations, and timeline**. Submit our quote form and we will provide an **itemised written proposal** with zero hidden charges.',
    },
    {
      question: 'What do I need to prepare before development starts?',
      answer:
        'Helpful inputs include your **logo/brand assets**, list of services, verified contact details, and any reference sites you admire. If you need branding or copy structure, our team can guide you step by step.',
    },
    {
      question: 'Do you provide website security, backups, and ongoing maintenance?',
      answer:
        'Yes. We offer optional **post-launch maintenance plans** covering security updates, uptime checks, automated backups, bug fixes, and new feature additions.',
    },
  ],

  'software-development': [
    {
      question: 'What custom software systems does Hartitudeh Tech Solutions build?',
      answer:
        'We engineer **custom enterprise software**, **desktop applications**, **Inventory, School, Hospital, and Payroll Management Systems**, **Point of Sale (POS)**, **CRM**, **ERP**, and **business automation platforms**.',
    },
    {
      question: 'Should we buy off-the-shelf software or invest in custom software?',
      answer:
        'Off-the-shelf tools work for generic tasks, but **custom software** wins when your business has **unique billing rules, multi-branch workflows, custom reporting**, or wants to avoid perpetual per-seat subscription fees.',
    },
    {
      question: 'Can you tailor a School, Hospital, or POS system to our exact workflow?',
      answer:
        'Yes. We map your **exact staff roles, approval steps, receipts/invoices, and management reports** so the software fits your real operations rather than forcing your team to work around rigid templates.',
    },
    {
      question: 'Can your desktop and web software work offline or in low-connectivity locations?',
      answer:
        'Yes. Where operations require uninterrupted checkout or clinic/school usage, we architect **offline-capable POS/desktop systems** or local-network sync solutions that reconcile cleanly when internet returns.',
    },
    {
      question: 'How do you keep sensitive business, payroll, or patient data secure?',
      answer:
        'We enforce **role-based access control (RBAC)**, modern password hashing, **encrypted connections (HTTPS/TLS)**, server-side input validation, audit logs, and **automated encrypted backups**.',
    },
    {
      question: 'How long does custom software development usually take?',
      answer:
        'Focused operational tools or Phase-One MVPs generally take **6–10 weeks**, while multi-module **ERP, Hospital, or Enterprise platforms** take **3–6 months** delivered in testable milestone phases.',
    },
    {
      question: 'Will we be able to see progress before the software is finished?',
      answer:
        'Yes. We follow an **agile milestone workflow** with regular live staging previews so your stakeholders review working modules early and confirm everything matches expectations.',
    },
    {
      question: 'Can you migrate our historical records from Excel or an older system?',
      answer:
        'Yes. We plan **structured data cleaning and verified data migration** so your existing customer, student, patient, or inventory records move safely into the new platform.',
    },
    {
      question: 'Do you train our staff on how to use the new software?',
      answer:
        'Every software deployment includes **role-specific user guides** and **hands-on staff onboarding sessions** so administrators and daily operators feel confident from day one.',
    },
    {
      question: 'What happens after launch if we need new modules or technical support?',
      answer:
        'We provide structured **post-launch support, SLA maintenance, and iterative feature expansion** so your software evolves smoothly as your business grows.',
    },
  ],

  'mobile-app-development': [
    {
      question: 'Do you build apps for both Android and iOS?',
      answer:
        'Yes. We develop **native Android**, **native iOS**, and **cross-platform mobile applications** (one unified codebase running smoothly on both Google Play and Apple App Store).',
    },
    {
      question: 'Is cross-platform or native app development better for my project?',
      answer:
        'For most startups, SMEs, e-commerce brands, and educational apps, **cross-platform development** delivers near-native performance on **both Android and iOS** at significantly lower cost and faster launch speed.',
    },
    {
      question: 'Can you build the backend server and admin dashboard alongside the mobile app?',
      answer:
        'Yes. We engineer the complete ecosystem—**mobile app frontend, secure REST/cloud backend APIs, database, and web admin dashboard**—so you manage users, orders, and content effortlessly.',
    },
    {
      question: 'Do you handle Google Play Store and Apple App Store publishing?',
      answer:
        'Yes. We guide you through **developer account setup**, store screenshots, privacy disclosures, build signing, and **Play Store / App Store review submission**.',
    },
    {
      question: 'Can you integrate Nigerian and international payments into my mobile app?',
      answer:
        'Yes. We integrate **Paystack, Flutterwave, Stripe**, wallet top-ups, and in-app billing flows cleanly with verified server-side transaction webhooks.',
    },
    {
      question: 'How long does it take to build and publish a mobile application?',
      answer:
        'A focused business or MVP mobile app typically takes **6–12 weeks**, while feature-rich **e-commerce, fintech, or multi-role apps** take **3–5 months** including QA testing and store approval.',
    },
    {
      question: 'Will I see clickable UI/UX designs before coding begins?',
      answer:
        'Yes. We design **interactive mobile screen prototypes** first so you review every tap flow, colour, and button before engineering starts.',
    },
    {
      question: 'Can you support push notifications, GPS maps, and real-time chat?',
      answer:
        'Yes. We build modern mobile capabilities including **push notifications**, **location/delivery tracking**, biometric login, camera uploads, and real-time messaging.',
    },
    {
      question: 'Who owns the source code and app store accounts?',
      answer:
        'Upon completion and settlement, **you own your app store developer accounts and agreed project source code**—no vendor lock-in.',
    },
    {
      question: 'Do you offer ongoing mobile app maintenance after OS updates?',
      answer:
        'Yes. Our **mobile app maintenance plans** cover Android/iOS SDK updates, bug fixes, performance tuning, and feature releases.',
    },
  ],

  'graphics-branding': [
    {
      question: 'What is included in a complete Brand Identity Design package?',
      answer:
        'A complete identity typically covers **primary & secondary logo lockups**, **colour palette codes**, **typography rules**, **business card & stationery layouts**, social profile kits, and a **Brand Guidelines document**.',
    },
    {
      question: 'Can I request individual designs like flyers, company profiles, or brochures?',
      answer:
        'Yes. We handle both **full brand identity systems** and standalone **flyers, posters, banners, business cards, brochures, catalogues, company profiles, and product mockups**.',
    },
    {
      question: 'Do you also design UI/UX interfaces for websites and mobile apps?',
      answer:
        'Yes. Our **UI/UX Design** capability creates clean wireframes, responsive design systems, and clickable prototypes ready for seamless developer handover.',
    },
    {
      question: 'What file formats will I receive when my design is approved?',
      answer:
        'You receive appropriately organised **web formats (SVG, transparent PNG, JPG)** and **print-ready CMYK PDF files** with proper bleed and trim marks, plus editable source files where scoped.',
    },
    {
      question: 'How many design concepts and revision rounds are included?',
      answer:
        'We present **focused initial concepts** anchored in your brief and include **structured revision rounds** so every detail is refined cleanly without delays.',
    },
    {
      question: 'Can you refresh or modernise our existing logo without losing recognition?',
      answer:
        'Yes. We can perform a **brand refresh**—polishing proportions, typography, and colour contrast while preserving the heritage your customers already recognise.',
    },
    {
      question: 'How fast is turnaround for flyers, social media graphics, or pitch profiles?',
      answer:
        'Single flyers or social creative batches typically deliver in **2–4 business days**, while full **brand identities, brochures, and UI/UX systems** take **1–3 weeks** depending on scope.',
    },
    {
      question: 'Can you create realistic 3D product mockups for packaging and presentations?',
      answer:
        'Yes. Our **Product Mockup Design** service renders crisp packaging, apparel, stationery, and digital device presentations ideal for marketing and investor decks.',
    },
    {
      question: 'Do you offer ongoing monthly social media design retainers?',
      answer:
        'Yes. Businesses, churches, schools, and creators can partner with us on **monthly creative retainers** for consistent, on-brand social posts and campaign graphics.',
    },
    {
      question: 'Will my print designs be properly prepared for commercial printers?',
      answer:
        'Always. We set accurate **300 DPI resolution, CMYK colour profiles, safe margins, and bleed settings** so your brochures, banners, and cards print crisply.',
    },
  ],

  'digital-marketing': [
    {
      question: 'Which digital marketing channels do you manage?',
      answer:
        'We manage **Social Media Management**, **Facebook & Instagram Ads**, **Google Ads (Search & Display)**, **Search Engine Optimization (SEO)**, **SEM**, **Email Marketing**, and **Content Marketing**.',
    },
    {
      question: 'How do you measure success on marketing campaigns?',
      answer:
        'We track **real business KPIs**—qualified leads, WhatsApp/quote enquiries, website conversions, search impressions, click-through rates, and **cost per lead**—not vanity likes alone.',
    },
    {
      question: 'Is ad spend included in your management fee?',
      answer:
        'No. Your **direct media ad spend** paid to Meta (Facebook/Instagram) or Google Ads is funded separately so you keep **100% transparency and control** over your exact ad budget.',
    },
    {
      question: 'How long does SEO take to show noticeable results?',
      answer:
        'Technical SEO fixes and local Lagos search optimisation often improve indexing within weeks, while competitive **organic ranking growth** typically builds steadily over **3–6 months**.',
    },
    {
      question: 'Can you create the ad graphics, videos, and landing pages too?',
      answer:
        'Yes! Because our **design, video, and web teams work under one roof**, we produce high-converting **ad creatives, promo reels, and dedicated landing pages** aligned to every campaign.',
    },
    {
      question: 'Do you work with small businesses on modest ad budgets?',
      answer:
        'Yes. We tailor **online business growth strategies** to your stage—starting with focused high-intent campaigns, proving ROI, and scaling only what converts.',
    },
    {
      question: 'How often will I receive campaign performance reports?',
      answer:
        'Clients receive **clear monthly (or bi-weekly) performance reports** explaining what worked, leads generated, and exact optimisations planned for the next cycle.',
    },
    {
      question: 'Can you help set up email marketing and automated follow-ups?',
      answer:
        'Yes. We design clean **email newsletters, welcome sequences, and lead-nurture workflows** that keep prospects engaged without spamming.',
    },
    {
      question: 'Who owns our Facebook, Instagram, and Google Ads accounts?',
      answer:
        'You do. We always configure campaigns inside **your organisation’s own Business Manager and Google Ads accounts** so you retain permanent ownership of audience data and history.',
    },
    {
      question: 'How quickly can a new paid advertising campaign go live?',
      answer:
        'Once your brand brief, creatives, and tracking pixels are approved, most **Facebook, Instagram, or Google Ads campaigns** launch within **5–7 business days**.',
    },
  ],

  'ai-automation': [
    {
      question: 'What practical AI solutions can you implement for my business today?',
      answer:
        'We build **AI website chatbots**, **AI-powered customer support**, **business process & workflow automation**, **AI business assistants**, and **AI content, image, video & voiceover pipelines**.',
    },
    {
      question: 'Can an AI chatbot be trained specifically on our company services and FAQs?',
      answer:
        'Yes. We connect your chatbot strictly to **your approved documents, service catalogue, and policies** with guardrails so it gives accurate answers and hands off complex requests to your staff.',
    },
    {
      question: 'Can you integrate AI into our existing website, WhatsApp, or CRM?',
      answer:
        'Yes. Our **AI integration into existing systems** embeds assistants directly into your current site, enquiry forms, CRM, email inbox, or operational dashboard without rebuilding everything.',
    },
    {
      question: 'What kinds of repetitive workflows can you automate?',
      answer:
        'Common automations include **instant lead qualification & routing**, invoice/receipt alerts, appointment confirmations, **automated report summaries**, and multi-app data syncing.',
    },
    {
      question: 'Will AI automation keep our private customer and company data safe?',
      answer:
        'Yes. We implement **least-privilege API access**, privacy-respecting model settings, no public exposure of private records, and human-in-the-loop review for sensitive actions.',
    },
    {
      question: 'How do AI content, image, video, and voiceover solutions help marketing teams?',
      answer:
        'They dramatically speed up **product concepts, promotional ad variations, voiceover narration, and draft marketing copy**—always polished by human creative direction so quality stays elevated.',
    },
    {
      question: 'Are ongoing AI model/API usage fees separate from setup costs?',
      answer:
        'Yes. Setup and integration are quoted upfront, while ongoing third-party **API token/usage fees** (e.g., OpenAI, Google Gemini, ElevenLabs) run transparently on your own provider account.',
    },
    {
      question: 'How long does it take to deploy an AI chatbot or workflow automation?',
      answer:
        'A website **AI assistant or core workflow automation** can typically be scoped, tested, and launched in **1–3 weeks**, while multi-system enterprise automations take **3–6 weeks**.',
    },
    {
      question: 'Does our team need technical skills to operate the AI tools after handover?',
      answer:
        'No. We design clean controls and deliver **hands-on team onboarding** so non-technical staff can update knowledge docs and monitor automations confidently.',
    },
    {
      question: 'What if the AI cannot answer a customer’s question?',
      answer:
        'We build **smart human escalation**—capturing the visitor’s contact details or routing them seamlessly to WhatsApp, email, or your support desk whenever human judgment is needed.',
    },
  ],

  cybersecurity: [
    {
      question: 'What cybersecurity services do you offer for SMEs and organisations?',
      answer:
        'We provide **Website Security**, **Cybersecurity Consulting**, **Network Security**, **Data Protection**, **Security Auditing**, **Vulnerability Assessment**, **Malware Removal**, **Backup & Recovery**, **Security Monitoring**, and **Employee Training**.',
    },
    {
      question: 'My website was hacked, defaced, or flagged by Google—can you fix it?',
      answer:
        'Yes. We perform rapid **malware detection and removal**, close the exploited vulnerability, rotate compromised credentials, and assist with **clean site restoration and blacklist review**.',
    },
    {
      question: 'What happens during a Security Audit and Vulnerability Assessment?',
      answer:
        'We systematically inspect your **website, cloud setup, user permissions, SSL/headers, and office network** to uncover misconfigurations and deliver a **prioritised remediation roadmap**.',
    },
    {
      question: 'Why is Employee Cybersecurity Training important if we have technical defences?',
      answer:
        'Most real-world breaches begin with **phishing emails, weak passwords, or social engineering**. Practical staff training equips employees to spot scams and protect company data daily.',
    },
    {
      question: 'Do you set up automated Backup and Disaster Recovery systems?',
      answer:
        'Yes. We configure **automated, encrypted off-site backups** and run **restore verification checks** so your business can recover rapidly from hardware failure, human error, or ransomware.',
    },
    {
      question: 'Can you harden WordPress, custom web apps, and cloud servers?',
      answer:
        'Yes. We apply **web application firewalls (WAF), rate limiting, secure HTTP headers, patch management, least-privilege roles**, and brute-force protection across modern stacks.',
    },
    {
      question: 'How do you protect confidentiality during a security engagement?',
      answer:
        'All audit findings, credentials, and architecture notes are handled under **strict confidentiality** and shared solely with designated leadership.',
    },
    {
      question: 'How often should a growing business run a vulnerability assessment?',
      answer:
        'We recommend a baseline audit immediately, followed by **semi-annual or annual reviews**—and always after major software launches or office network expansions.',
    },
    {
      question: 'Do you provide ongoing security monitoring?',
      answer:
        'Yes. Our **Security Monitoring** arrangements track uptime, SSL health, suspicious login attempts, and critical dependency alerts proactively.',
    },
    {
      question: 'How do we get started if we are unsure where our biggest risks are?',
      answer:
        'Book an initial **Cybersecurity Consulting & Baseline Audit**—we will assess your current environment in plain language and focus first on the highest-impact fixes.',
    },
  ],

  'networking-infrastructure': [
    {
      question: 'What does your Networking & IT Infrastructure service cover?',
      answer:
        'We handle **Computer Networking**, **LAN/WAN installation**, **Wireless Wi-Fi setup**, **Server installation & configuration**, **Router & Switch configuration**, **CCTV installation**, **Access Control Systems**, and ongoing **Network Maintenance**.',
    },
    {
      question: 'Can you set up a brand-new office, school, or church IT network from scratch?',
      answer:
        'Yes. We conduct a **site survey**, design the structured topology, supply or specify reliable hardware, execute neat cabling, and configure **fast, segmented Wi-Fi and wired access**.',
    },
    {
      question: 'Can we view our CCTV cameras remotely on our phones?',
      answer:
        'Yes. Our **CCTV installations** are configured with secure **mobile and desktop remote viewing**, motion alerts, and reliable local/network recording storage.',
    },
    {
      question: 'What types of Access Control Systems do you install?',
      answer:
        'We deploy **biometric (fingerprint/facial), RFID keycard, and PIN door access systems** with attendance/entry logging for offices, server rooms, estates, and institutions.',
    },
    {
      question: 'Do you troubleshoot slow Wi-Fi or dead zones in existing buildings?',
      answer:
        'Yes. We audit signal interference, router placement, and bandwidth bottlenecks, then configure **business-grade access points and properly managed switches** for reliable coverage.',
    },
    {
      question: 'Are networking hardware, cables, and CCTV cameras included in the quote?',
      answer:
        'We provide a **transparent itemised quote** separating verified hardware/cabling materials from professional installation and configuration labour—or we can install approved hardware you already own.',
    },
    {
      question: 'Can you separate guest Wi-Fi from our private company network?',
      answer:
        'Yes. We configure **VLAN segmentation and secure guest portals** so visitors get internet access without ever touching your internal servers, printers, or financial devices.',
    },
    {
      question: 'Do you configure on-premise file servers and shared office printers?',
      answer:
        'Yes. We install and configure **local servers, NAS storage, Active Directory/shared folders**, user permissions, and networked printers cleanly.',
    },
    {
      question: 'Where do you carry out physical networking and CCTV installations?',
      answer:
        'Our field technicians operate primarily across **Ajah, Lekki, Victoria Island, Ikoyi, and greater Lagos**, with scheduled deployments available to other Nigerian states by arrangement.',
    },
    {
      question: 'Do you offer preventive Network Maintenance after installation?',
      answer:
        'Yes. We provide **scheduled maintenance contracts** covering firmware updates, cabling checks, CCTV storage health, and rapid fault resolution.',
    },
  ],

  'computer-training': [
    {
      question: 'What courses are available under Computer Training & ICT Education?',
      answer:
        'We train learners in **Computer Appreciation**, **Frontend, Backend & Full-Stack Web Development**, **Python**, **JavaScript**, **Database Management**, **Graphics Design**, **UI/UX Design**, **Microsoft Office**, **Digital Literacy**, **Cybersecurity**, **AI Tools**, and **IT Certification Preparation**.',
    },
    {
      question: 'Do I need prior tech experience to enrol?',
      answer:
        'No! We welcome **complete beginners** (starting from Computer Appreciation and Digital Literacy) as well as intermediate learners upgrading into coding, UI/UX, cybersecurity, or AI.',
    },
    {
      question: 'Are classes held in person in Ajah, Lagos or online?',
      answer:
        'We offer **in-person practical classes in Ajah, Lagos**, **live instructor-led online sessions**, and **hybrid cohorts** depending on the track and schedule.',
    },
    {
      question: 'Will I build real projects during training?',
      answer:
        'Yes. Every technical and creative track is **hands-on and project-driven**—learners complete guided labs and capstone projects they can showcase in a personal portfolio.',
    },
    {
      question: 'Can you train corporate staff, teachers, or church media teams as a group?',
      answer:
        'Yes. We design **tailored corporate and institutional workshops** for Microsoft Office productivity, AI workplace tools, cybersecurity awareness, graphics, and media production.',
    },
    {
      question: 'What equipment do learners need to bring?',
      answer:
        'Learners in coding, design, and advanced tracks are encouraged to use a **personal laptop** so they can practise between classes; required free/open software is guided during onboarding.',
    },
    {
      question: 'How long do training programmes last?',
      answer:
        'Focused courses (like Microsoft Office, AI Tools, or Digital Literacy) run **4–6 weeks**, while intensive **Web Development, Python, Graphics, or UI/UX** tracks run **6–12 weeks**.',
    },
    {
      question: 'How are tuition fees and next cohort dates confirmed?',
      answer:
        'Register your interest through our **Tech Academy registration form** and our coordinator will send the **current approved intake calendar, class schedule, and official fee details**.',
    },
    {
      question: 'Do you help students prepare for recognised IT certifications?',
      answer:
        'Yes. Our **Professional IT Certification Preparation** track structures study plans, mock practice, and lab readiness for industry credentials (official exam body fees are paid directly to the exam vendor).',
    },
    {
      question: 'Do you offer weekend or evening classes for working professionals and students?',
      answer:
        'Yes. Depending on the active cohort, we schedule **weekday, evening, and weekend options**—let us know your preference on the registration form.',
    },
  ],

  'cloud-devops': [
    {
      question: 'Which cloud platforms do you work with?',
      answer:
        'We engineer and manage workloads across **Amazon Web Services (AWS)**, **Microsoft Azure**, **Google Cloud Platform (GCP)**, Vercel, and managed Linux cloud servers.',
    },
    {
      question: 'Can you migrate our existing website or software to the cloud safely?',
      answer:
        'Yes. We plan **low-downtime cloud migrations** covering DNS cutover, database transfer, SSL provisioning, environment secrets, and full post-migration verification.',
    },
    {
      question: 'How does CI/CD Pipeline Setup benefit our development workflow?',
      answer:
        'Automated **CI/CD pipelines** run tests and deploy code updates consistently with one merge—eliminating risky manual FTP uploads and enabling **instant rollbacks** if needed.',
    },
    {
      question: 'Why should we consider Docker Containerization?',
      answer:
        '**Docker containerization** packages your application and its exact runtime dependencies together so it behaves identically on developer laptops, staging, and production servers.',
    },
    {
      question: 'Can you help reduce high or unpredictable monthly cloud bills?',
      answer:
        'Yes. We audit **over-provisioned servers, unused storage, and bandwidth usage**, rightsizing your cloud architecture for optimal performance per naira/dollar spent.',
    },
    {
      question: 'Do you set up Cloud Backup and Disaster Recovery?',
      answer:
        'Yes. We implement **automated daily database & file snapshots**, geo-redundant storage, and documented **restore rehearsal procedures** for business continuity.',
    },
    {
      question: 'Do we keep ownership of our AWS, Azure, or Google Cloud accounts?',
      answer:
        'Always. Infrastructure is provisioned inside **your organisation’s own cloud billing account** with least-privilege IAM roles for clean security and ownership.',
    },
    {
      question: 'Can you handle ongoing Linux/Cloud Server Administration?',
      answer:
        'Yes. Our **Cloud Server Management** covers OS security patches, firewall tuning, SSL renewals, log monitoring, and performance alerts.',
    },
    {
      question: 'Can you set up separate staging and production environments?',
      answer:
        'Yes. Every production DevOps setup includes isolated **staging and production environments** so new features are tested safely before customers see them.',
    },
    {
      question: 'How quickly can you deploy or fix a struggling production server?',
      answer:
        'Reach out via our **Quote or WhatsApp channel**—we can begin an infrastructure triage promptly and stabilise your deployment pipeline.',
    },
  ],

  'tech-consultancy': [
    {
      question: 'What does IT Consultancy & Support cover for a business?',
      answer:
        'We provide **Business Technology Consulting**, **IT Equipment Procurement**, **Computer Installation & Repairs**, **Software Installation**, **Technical Support & Helpdesk**, **Data Migration**, and **Infrastructure Planning**.',
    },
    {
      question: 'Can we book a one-off advisory consultation before committing to a project?',
      answer:
        'Yes. A single **focused advisory session** helps founders and managers validate software options, review vendor quotes, and avoid costly technology mistakes.',
    },
    {
      question: 'Do you help businesses choose and buy the right laptops and office IT gear?',
      answer:
        'Yes. Through **IT Equipment Procurement**, we recommend reliable hardware specs aligned to your workload and budget, then handle complete **setup and software configuration**.',
    },
    {
      question: 'Do you handle computer repairs, upgrades, and OS/software installation?',
      answer:
        'Yes. We perform **hardware diagnostics, SSD/RAM performance upgrades, OS installation, licensed software configuration**, and preventive computer maintenance.',
    },
    {
      question: 'How does your IT Helpdesk Support work for SMEs?',
      answer:
        'Teams can engage us on **per-incident support** or a **monthly IT retainer** combining fast remote troubleshooting with scheduled on-site visits in Lagos.',
    },
    {
      question: 'Can you migrate our company emails and files safely to Google Workspace or Microsoft 365?',
      answer:
        'Yes. Our **Data Migration** service transfers mailboxes, contacts, calendars, and cloud drives cleanly with **zero data loss** and minimal team disruption.',
    },
    {
      question: 'Are your technology recommendations vendor-neutral?',
      answer:
        'Yes. We recommend tools based strictly on **reliability, total cost of ownership, and fit for your team**—never pushing bloated enterprise software you do not need.',
    },
    {
      question: 'Can you audit an underperforming website or software built by another vendor?',
      answer:
        'Yes. We conduct objective **code, UX, security, and performance audits** and provide a clear recovery or modernisation roadmap.',
    },
    {
      question: 'Do you support schools, churches, and non-profits as well as private companies?',
      answer:
        'Yes. We regularly advise **SMEs, startups, schools, churches, and NGOs** on practical, budget-conscious digital systems.',
    },
    {
      question: 'How do we schedule an IT consultation?',
      answer:
        'Click **Book IT Consultation** to share a short summary of your challenge, or reach us directly on **WhatsApp** to schedule a call or studio meeting in Ajah.',
    },
  ],

  'data-analytics': [
    {
      question: 'What services are included in Data Management & Analytics?',
      answer:
        'We offer **Database Design & Administration**, **Data Entry & Cleaning**, **Data Analysis**, **Business Intelligence (BI)**, **Data Visualization**, **Reporting Dashboards**, and **Excel Automation**.',
    },
    {
      question: 'Our spreadsheets are messy and full of duplicates—can you clean them?',
      answer:
        'Yes. Our **Data Cleaning & Standardisation** service removes duplicates, fixes formatting inconsistencies, validates missing fields, and structures your records for reliable analysis.',
    },
    {
      question: 'Can you automate our weekly or monthly Excel reports?',
      answer:
        'Yes. Through **Excel Automation** (Power Query, structured formulas, templates, and macros), we turn hours of manual spreadsheet copy-pasting into **one-click automated reports**.',
    },
    {
      question: 'What tools do you use to build Reporting Dashboards and BI?',
      answer:
        'Depending on your organisation’s ecosystem, we build interactive dashboards using **Power BI, Looker Studio, Excel BI**, or custom **web-based executive dashboards** connected live to your database.',
    },
    {
      question: 'Can you design a proper database to replace disconnected spreadsheets?',
      answer:
        'Yes. We design clean, normalised **PostgreSQL, MySQL, or SQL Server databases** that enforce data integrity, speed up queries, and scale cleanly across departments.',
    },
    {
      question: 'Do you handle bulk Data Entry and digitisation of paper records?',
      answer:
        'Yes. Our **Data Entry Services** follow double-check quality validation to digitise paper forms, inventories, or historical registers accurately.',
    },
    {
      question: 'How do you keep our financial and customer data confidential?',
      answer:
        'All client datasets are processed inside **access-restricted environments** under strict confidentiality and returned securely without public exposure.',
    },
    {
      question: 'Can you train our staff to maintain and read the new dashboards?',
      answer:
        'Yes. Every analytics handover includes a clear **walkthrough session** so managers and analysts can filter, refresh, and export insights independently.',
    },
    {
      question: 'How long does it take to build a Business Intelligence dashboard?',
      answer:
        'A focused **KPI dashboard or Excel automation** typically takes **1–3 weeks**, while multi-source **database + BI architecture** projects take **3–6 weeks**.',
    },
    {
      question: 'What do we need to share to start a Data Analytics engagement?',
      answer:
        'Share a sample of your current data format (or anonymised columns) and the **top 3–5 business questions** leadership wants answered at a glance.',
    },
  ],

  'video-editing': [
    {
      question: 'What types of videos do you produce and edit?',
      answer:
        'We produce **Promotional & Corporate Videos**, **Animated Explainer Videos**, **2D & 3D Animation**, **Motion Graphics**, **YouTube Videos**, **Product Ads**, **AI Marketing Videos**, and **Professional Voiceovers**.',
    },
    {
      question: 'Can you deliver both widescreen (YouTube/Web) and vertical (Reels/TikTok/Shorts) formats?',
      answer:
        'Yes. Let us know your target platforms upfront so we frame and export crisp **16:9 widescreen, 9:16 vertical, and 1:1 square** deliverables cleanly.',
    },
    {
      question: 'Do you create Animated Explainer Videos from scratch—including script and voiceover?',
      answer:
        'Yes. We can guide **script structuring, storyboard direction, professional voiceover recording, 2D/3D animation**, and sound design from concept to final render.',
    },
    {
      question: 'What are AI Marketing Videos and when should a brand use them?',
      answer:
        '**AI Marketing Video Production** pairs modern AI visual/voice tools with **human editing, pacing, and brand polish**—ideal for rapid product ads, social campaigns, and high-output testing.',
    },
    {
      question: 'How do I send my raw video footage to your editing team?',
      answer:
        'Once scoped, we share a **secure cloud upload link** (Google Drive / WeTransfer) or coordinate direct drive handover at our Ajah, Lagos studio.',
    },
    {
      question: 'How many revision rounds are included in video editing projects?',
      answer:
        'Every video includes a **structured review cut and revision round** so timing, titles, music balance, and captions match your vision before final export.',
    },
    {
      question: 'Do you include captions and subtitles for social media accessibility?',
      answer:
        'Yes. We offer clean **branded on-screen captions** (vital for silent mobile scrolling) as well as standard **SRT subtitle files**.',
    },
    {
      question: 'Can you edit ongoing weekly YouTube channels or church/event highlights?',
      answer:
        'Yes. Creators, brands, and organisations can partner with us on **recurring monthly video editing retainers** for predictable turnaround.',
    },
    {
      question: 'What is the typical turnaround time for a video project?',
      answer:
        'Short social edits and promo cuts generally take **3–5 business days**, while custom **2D/3D animations and corporate explainers** take **1–3 weeks** depending on length and complexity.',
    },
    {
      question: 'Can you match our existing brand colours, fonts, and logo animations?',
      answer:
        'Absolutely. We build **custom branded intros, outros, and lower thirds** aligned strictly to your brand identity.',
    },
  ],

  'ecommerce-business-tech': [
    {
      question: 'What is included in your E-commerce & Business Technology service?',
      answer:
        'We build **Online Stores**, **Payment Gateway Integrations**, **Inventory & Order Automation**, **Booking & Reservation Systems**, **Customer Management Platforms**, and **Business Workflow Automation**.',
    },
    {
      question: 'Which payment gateways can you integrate into our online store?',
      answer:
        'We integrate **Paystack, Flutterwave, Monnify, Stripe**, bank transfer verification, and global multi-currency checkout options smoothly.',
    },
    {
      question: 'Will our inventory automatically update when customers place orders?',
      answer:
        'Yes. Our **Inventory Automation and Order Management Systems** adjust stock counts automatically, trigger low-stock alerts, and prevent overselling.',
    },
    {
      question: 'Can you build Booking and Reservation Systems for salons, clinics, hotels, or consultants?',
      answer:
        'Yes. We build **real-time appointment and reservation portals** with calendar availability, optional upfront deposits, and automated email/WhatsApp reminders.',
    },
    {
      question: 'Can customers track their orders and receive automatic receipts?',
      answer:
        'Yes. Buyers receive **instant payment receipts and order-status updates** while your team manages fulfilment cleanly from one admin dashboard.',
    },
    {
      question: 'Can we manage products, discounts, and delivery zones ourselves?',
      answer:
        'Yes. You get an intuitive **merchant dashboard** to add products, update prices, create promo codes, and configure Lagos, interstate, or international delivery fees.',
    },
    {
      question: 'Is the online store optimised for mobile shoppers?',
      answer:
        'Yes. Most online shoppers browse and pay on mobile phones, so we design **fast, thumb-friendly product galleries and streamlined 2-step checkouts**.',
    },
    {
      question: 'Can you connect our online store to WhatsApp, CRM, or accounting exports?',
      answer:
        'Yes. We integrate **WhatsApp order notifications**, customer records, and CSV/accounting exports so sales and operations stay perfectly synced.',
    },
    {
      question: 'How long does it take to launch a full online store or booking platform?',
      answer:
        'A focused **e-commerce store or booking system** typically launches in **3–6 weeks**, while custom multi-vendor or ERP-integrated platforms take **6–12 weeks**.',
    },
    {
      question: 'Do you help test live payments and train our staff before going live?',
      answer:
        'Yes. We run **end-to-end test and live checkout verification** and walk your team through managing orders, refunds, and inventory before launch.',
    },
  ],

  printing: [
    {
      question: 'What types of printing services does Hartitudeh Tech Solutions render?',
      answer:
        'We print **all kinds of commercial and everyday jobs**—including **document printing & binding**, **flex & large-format banners**, **roll-up banner stands**, **flyers, posters, business cards, brochures, company profiles, invitations, branded stationery, stickers**, and **custom packaging**.',
    },
    {
      question: 'Do you offer doorstep delivery around Ikota, Lagos?',
      answer:
        'Yes! We provide **fast, convenient doorstep delivery** for customers around **Ikota Villa Estate, Ikota, Ajah, VGC, Chevron, and Lekki**, so you can send your files online via WhatsApp or email and receive finished prints right at your home or office.',
    },
    {
      question: 'Can I send my document or artwork on WhatsApp for quick printing and delivery?',
      answer:
        'Absolutely. Simply send your **PDF, Word document, or print-ready artwork** via our **WhatsApp or Quote form**, confirm quantity and finishing, and we will print and deliver straight to your doorstep around Ikota/Ajah.',
    },
    {
      question: 'Do you print and assemble Roll-Up Banners and outdoor Flex Banners?',
      answer:
        'Yes. We print crisp **high-resolution roll-up banners** (complete with durable aluminium retractable stands and carry bags) as well as **weather-resistant outdoor flex banners, backdrops, and signage**.',
    },
    {
      question: 'Can you design my flyer, banner, or business card before printing?',
      answer:
        'Yes! Because our **Graphics Design & Branding** and **Printing** teams work together under one roof, we can handle **custom artwork design, prepress proofing, and commercial printing** seamlessly.',
    },
    {
      question: 'Do you handle everyday document printing, photocopying, and spiral/thermal binding?',
      answer:
        'Yes. Whether you need **sharp colour or black-and-white documents**, project reports, proposals, school materials, **lamination, or spiral/comb/thermal binding**, we deliver clean, crisp results.',
    },
    {
      question: 'What file formats give the sharpest print quality?',
      answer:
        'For best results, send **high-resolution PDF (300 DPI, CMYK)**, CorelDRAW, Illustrator, or sharp PNG/JPG files. Our prepress team always inspects **resolution, margins, and bleeds** before printing.',
    },
    {
      question: 'How fast is turnaround for documents, flyers, and roll-up banners?',
      answer:
        '**Everyday documents and urgent prints** can often be completed **same-day**, while bulk **flyers, business cards, roll-up banners, and brochures** typically deliver within **24–72 hours** depending on quantity and finish.',
    },
    {
      question: 'Do you print bulk event programmes, church flyers, and corporate stationery?',
      answer:
        'Yes. We support **churches, schools, SMEs, and corporate events** with volume discounts on **invitations, event programmes, branded receipts/invoices, letterheads, brochures, and branded souvenirs**.',
    },
    {
      question: 'How do I request a printing quote and arrange Ikota doorstep delivery?',
      answer:
        'Click **Request Printing Quote** or chat with us on **WhatsApp** with your **item type, size, quantity, preferred finish (matte/gloss)**, and your delivery address around Ikota/Ajah for a prompt quote.',
    },
  ],
};
