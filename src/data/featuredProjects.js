import rawProjects from './projects.json';

const PROJECT_OVERRIDES = {
  'myday-mobile': {
    displayTitle: 'MyDay Mobile App',
    category: 'Mobile Application',
    subtitle: 'Personal Productivity & Finance Management App',
    summary:
      'MyDay is an all-in-one personal productivity application designed to help users manage daily tasks, schedules, personal finances, budgets and shared expenses through a unified mobile experience.',
    overview:
      'MyDay brings everyday planning, tasks, smart follow-up reminders, calendar views, personal finance budgets and group outing expense splitting into a dark-mode Android application backed by local SQLite storage. Optional cloud account backup and synchronization is planned for Milestone 10 and is not yet available.',
    features: [
      'Daily task management',
      'Task scheduling and prioritisation',
      'Smart reminders and follow-up notifications',
      'Calendar management',
      'Task performance analytics',
      'Personal income and expense tracking',
      'Daily, weekly and monthly budgets',
      'Group outing management',
      'Shared expense splitting',
      'Individual balances and repayments',
      'PDF statement export',
      'Local JSON backup and restoration',
      'In-app APK update management',
      'Personalisation and privacy settings',
    ],
    technology: ['Flutter', 'Dart', 'Drift/SQLite', 'Riverpod', 'Clean Architecture', 'CI/CD'],
    technologyNote:
      'Verified from Vithusan Vijayakumar’s Full-Stack CV (github.com/VTN02/My-Day).',
    role:
      'Developer: built the offline-first Flutter application combining tasks, scheduling, analytics and smart audio reminders, implemented the group expense and debt settlement engine with overpayment detection, designed the reactive SQLite architecture, and added automated PDF statement generation and in-app release synchronization.',
    statusNote:
      'Offline-first mobile application. Cloud backup & synchronization is planned for a future milestone and is not currently released. No public APK download URL is published yet.',
    metaTitle: 'MyDay Mobile App — Productivity & Finance | Vithusan Vijayakumar',
    metaDescription:
      'Explore MyDay, an offline-first mobile productivity and personal finance app featuring tasks, reminders, budgets, outing expense splitting and local SQLite backup.',
    cardCoverAlt: 'MyDay Mobile App Today dashboard showing quick actions, active outing budget and tasks',
  },
  'myday-admin': {
    displayTitle: 'MyDay Admin Dashboard',
    category: 'Admin Dashboard & Web Application',
    subtitle: 'Application Analytics & Management Dashboard',
    summary:
      'A centralised administration dashboard designed to manage the MyDay application, monitor usage analytics, manage application releases and track platform performance.',
    overview:
      'The MyDay Admin Console centralizes telemetry views, APK release management, website reach tracking, feature adoption analytics, reminder tune management, user account navigation and live backend health probes in a desktop-oriented web console. A live demo instance with dummy data is linked for preview.',
    features: [
      'Administrative dashboard',
      'Application usage analytics',
      'Website reach analytics',
      'APK release and version management',
      'Feature adoption analytics',
      'User engagement and retention monitoring',
      'User account management',
      'Reminder tune management',
      'System health monitoring',
    ],
    technology: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts', 'Vercel'],
    technologyNote:
      'Verified from Vithusan Vijayakumar’s Full-Stack CV.',
    role:
      'Developer: built the administration dashboard to track APK downloads, app usage and user retention with interactive charts, implemented Supabase authentication with role-based admin access and audit logging, and integrated GitHub Releases to sync Android release metadata and track downloads by version.',
    statusNote:
      'Live preview links to the demo admin dashboard (dummy data). Captured screenshots reflect actual states at capture time, including an empty account directory and observed diagnostic probe statuses.',
    metaTitle: 'MyDay Admin Dashboard — Analytics Console | Vithusan Vijayakumar',
    metaDescription:
      'A centralized administration console for MyDay featuring usage analytics, website reach, APK release management, engagement monitoring and system health diagnostics.',
    cardCoverAlt: 'MyDay Admin Console dashboard overview showing telemetry, APK releases and release distribution',
  },
  haveitall: {
    displayTitle: 'Haveitall.lk',
    category: 'E-commerce Website',
    subtitle: 'Beauty & Lifestyle E-commerce Platform',
    summary:
      'Haveitall.lk is an e-commerce website designed for Sri Lankan customers to discover and purchase skincare, cosmetics, beauty appliances, fashion accessories and lifestyle products from international brands.',
    overview:
      'Built for shoppers across Sri Lanka, Haveitall.lk combines promotional banner sliders, category-based department navigation, a brand discovery directory, filtering and sorting, detailed product pages, shopping bag management and WhatsApp ordering support in a responsive storefront.',
    features: [
      'Responsive e-commerce storefront',
      'Promotional banner sliders',
      'Product search',
      'Category-based product browsing',
      'Brand directory',
      'Product filtering and sorting',
      'Detailed product pages',
      'Shopping cart',
      'WhatsApp ordering integration',
      'Customer support interface',
    ],
    technology: ['Next.js', 'Tailwind CSS', 'Supabase', 'Cloudflare R2', 'Google OAuth', 'Fardar API'],
    technologyNote:
      'Verified from Vithusan Vijayakumar’s Full-Stack CV.',
    role:
      'Full-stack developer: built Customer and Admin portals with JWT/bcrypt auth and Google Sign-In, migrated catalog/order/user data from Express/MongoDB to Next.js App Router and Supabase PostgreSQL with WebP media on Cloudflare R2 via Sharp, integrated Fardar Express courier pickups, barcode waybills, bank-transfer receipts, coupons, pre-orders and invoices, and engineered SSR technical SEO (sitemap.xml, robots.txt, JSON-LD, llms.txt, products-feed.csv).',
    statusNote:
      'Screenshots are genuine desktop viewport captures of the live website. Any clipped hero text or placeholder product thumbnails reflect the live storefront at capture time.',
    metaTitle: 'Haveitall.lk — Beauty & Lifestyle E-commerce | Vithusan Vijayakumar',
    metaDescription:
      'Case study and screenshot gallery for Haveitall.lk, a responsive Sri Lankan beauty and lifestyle e-commerce storefront with brand browsing and WhatsApp ordering.',
    cardCoverAlt: 'Haveitall.lk homepage promotional banner and storefront navigation',
  },
  pickone: {
    displayTitle: 'PickOne.lk',
    category: 'Multi-Vendor E-commerce Marketplace',
    subtitle: 'Sri Lankan Online Shopping Marketplace',
    summary:
      'PickOne.lk is an online marketplace designed to connect customers with independent sellers through a unified shopping platform, offering convenient product discovery, store browsing and flexible ordering options.',
    overview:
      'PickOne.lk brings shoppers and independent Sri Lankan sellers together inside one marketplace. Customers can browse categories, brands, new arrivals, offers and public seller storefronts with product variants, wishlists, cart and WhatsApp ordering—while merchants onboard through subscription/free-trial plans and a four-step seller registration wizard.',
    features: [
      'Multi-vendor marketplace architecture',
      'Individual seller storefronts',
      'Product and category management',
      'Brand-based product browsing',
      'Product search and filtering',
      'Product variants and availability',
      'Wishlist and shopping cart',
      'Guest checkout',
      'WhatsApp ordering',
      'Seller-specific ordering and payment options',
      'Promotional banners and product offers',
      'Seller onboarding, free trial and subscription plans',
      'Four-step seller registration wizard',
      'Mobile-responsive shopping experience',
    ],
    technology: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare R2', 'Vercel'],
    technologyNote:
      'Verified from Vithusan Vijayakumar’s Full-Stack CV.',
    role:
      'Full-stack developer: built the Sri Lankan multi-vendor marketplace for customers, independent sellers, seller staff and admins, implemented checkout, bank-transfer receipt uploads on Cloudflare R2, combo offers and automated PDF receipts, designed role-based moderation, shop onboarding and maintenance controls, and integrated click/impression analytics with technical SEO (sitemap.xml, JSON-LD, Google Search Console).',
    statusNote:
      'Includes genuine desktop viewport captures of the live marketplace, public seller storefront, subscription plans and first seller registration step. Prices and availability reflect the capture moment.',
    metaTitle: 'PickOne.lk — Multi-Vendor Marketplace | Vithusan Vijayakumar',
    metaDescription:
      'Explore PickOne.lk, a Sri Lankan multi-vendor e-commerce marketplace featuring independent seller storefronts, onboarding plans, registration wizard and flexible ordering.',
    cardCoverAlt: 'PickOne.lk marketplace homepage with category sidebar and skincare promotional hero',
  },
};

const PICKONE_ADMIN_PROJECT = {
  slug: 'pickone-admin',
  title: 'PickOne.lk Admin Console',
  displayTitle: 'PickOne.lk Admin Console App',
  subtitle: 'Companion Android Marketplace Admin App',
  category: 'Mobile Application & Admin Console',
  summary:
    'A companion Flutter mobile application for managing PickOne.lk on the go—monitoring live views, impressions and clicks, orders, approval queues, and the official shop catalog.',
  overview:
    'Built with Flutter and Dart as the companion mobile admin console for PickOne.lk, this app shares a typed /api/v1 backend and PostgreSQL database with the web marketplace. It features dual Admin mode and pickone.lk Shop Mode navigation, live traffic and product CTR analytics with 3-second auto-refresh, inline product management and CSV import, a marketplace moderation approval centre, order tracking, and real-time order notifications.',
  features: [
    'Admin overview dashboard with live traffic, impressions, clicks and product counts',
    'Dual mode switcher between marketplace Admin mode and pickone.lk official Shop Mode',
    'Real-time analytics with 3s auto-refresh, CTR tracking, 7-day order chart and CSV export',
    'Product performance breakdown and most-clicked products modal',
    'Product catalog management with search, status tabs, inline edits and CSV import',
    'Marketplace approval centre for seller accounts, products, banners, payment proofs and profile edits',
    'Orders view with customer, delivery, item and payment detail inspection',
    'Official shop profile editor with COD and bank transfer toggles plus public product grid',
    'Dedicated navigation drawers for Admin mode and official Shop Mode workflows',
    'Activity notifications hub with unread/order filters and direct notification-to-order navigation',
    'Secure admin session authentication and live WebSocket synchronization',
  ],
  technology: ['Flutter', 'Dart', 'Provider', 'REST API', 'WebSockets', 'PostgreSQL'],
  technologyNote:
    'Verified from Vithusan Vijayakumar’s Full-Stack CV (PickOne Admin Mobile App — Flutter, Dart, Provider, REST API, WebSockets, PostgreSQL).',
  statusNote:
    'Internal mobile administration app — kept private with no public download or admin URL exposed. Screenshots reflect actual capture-time data (empty approval queue and order list, live view/click counts, and developer avatar).',
  isPrivateUrl: true,
  liveUrl: null,
  layout: 'portrait',
  accent: '#FF2542',
  cover: '/projects/pickone-admin/01-admin-overview.webp',
  gallery: [
    {
      src: '/projects/pickone-admin/01-admin-overview.webp',
      alt: 'PickOne Admin mobile overview showing live views, impressions, clicks, product counts and pending approvals queue',
      caption: 'Admin overview dashboard with live traffic metrics and quick actions',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/02-analytics-overview.webp',
      alt: 'Real-time analytics screen with 3-second auto-refresh badge, CTR metrics, 7-day order chart and Export CSV button',
      caption: 'Real-time analytics with CTR metrics, 7-day chart and CSV export',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/03-product-performance.webp',
      alt: 'Product performance list showing product thumbnails, SKUs and Approved status badges',
      caption: 'Product performance list with approval status indicators',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/04-most-clicked-products.webp',
      alt: 'Most clicked products bottom sheet modal showing product views and click counts',
      caption: 'Most-clicked products breakdown modal',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/05-products-management.webp',
      alt: 'Products management screen with Import CSV, Add product, status filter tabs, search and product table',
      caption: 'Catalog management with status filters, search and CSV import',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/06-approval-centre.webp',
      alt: 'Marketplace moderation approval centre covering seller accounts, products, banners, payment proofs and seller detail changes',
      caption: 'Approval centre for sellers, products, banners and payment proofs',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/07-orders.webp',
      alt: 'Admin orders screen displaying empty state ready for customer checkout orders',
      caption: 'Orders view for inspecting customer, delivery and payment details',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/08-official-shop-drawer.webp',
      alt: 'Official pickone.lk Shop Mode navigation drawer listing Dashboard, Products, Orders, Analytics, Offers, Banners, CSV import and Staff',
      caption: 'Official pickone.lk Shop Mode navigation drawer',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/09-admin-drawer.webp',
      alt: 'Marketplace Admin mode navigation drawer with Overview, Catalogue & Shops, Approvals & Orders, and Payments & Growth sections',
      caption: 'Marketplace Admin mode navigation drawer',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/10-official-shop-profile.webp',
      alt: 'Official pickone.lk verified shop profile showing location, Edit button, COD and bank transfer options and public product preview',
      caption: 'Official verified shop profile and payment options',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/11-official-shop-products.webp',
      alt: 'Official shop public products grid showing skincare and beauty items with LKR prices',
      caption: 'Official shop public products grid with LKR pricing',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
    {
      src: '/projects/pickone-admin/12-notifications.webp',
      alt: 'Activity notifications hub with Mark all as read, All updates/Unread/Orders filters and recent order notifications',
      caption: 'Activity notifications hub with order alerts and filters',
      width: 1080,
      height: 2340,
      captureType: 'supplied-mobile',
    },
  ],
  role:
    'Developer: built the companion Flutter/Dart Android admin app sharing a typed /api/v1 backend and PostgreSQL database with PickOne.lk, implemented secure admin session authentication, live WebSocket synchronization and direct notification-to-order navigation, and built mobile dashboards for website views, product clicks, orders and seller/product approval queues.',
  status: 'Project showcase',
  metaTitle: 'PickOne.lk Admin Console App — Flutter | Vithusan Vijayakumar',
  metaDescription:
    'Explore the PickOne.lk Admin Console mobile app built with Flutter and Dart featuring live marketplace analytics, product management, approval queues, orders and notifications.',
  cardCoverAlt: 'PickOne.lk Admin Console mobile app overview screen showing live views, impressions, clicks and pending approvals',
};

const ADDITIONAL_PROJECTS = [
  {
    slug: 'tuition-management-system',
    title: 'Tuition Management System',
    displayTitle: 'Tuition Management System',
    subtitle: 'Ruby Science Academy — Tuition Center & Admin Platform',
    category: 'Web Application',
    summary:
      'A comprehensive platform for tuition centers featuring a powerful admin panel. Administrators can manage student and teacher accounts, update timetables, share resources, and distribute announcement posters.',
    overview:
      'Built for Ruby Science Academy in Colombo Kotahena, this platform combines a modern public website—featuring interactive weekly timetables, learning gallery, parent/student testimonials, a four-step batch enrollment wizard and contact map—with an administrative panel for managing student and teacher accounts, schedules, shared resources and announcement posters.',
    features: [
      'Administrative panel for tuition center operations',
      'Student and teacher account management',
      'Interactive weekly class timetable and batch schedule',
      'Four-step student enrollment wizard (Student, Batch, Subjects, Summary)',
      'Resource sharing and announcement poster distribution',
      'Learning environment gallery and student/parent testimonials',
      'Contact details, embedded map, message form and WhatsApp button',
    ],
    technology: ['Next.js', 'React', 'Supabase'],
    technologyNote:
      'Technology tags preserved from the existing portfolio project listing.',
    statusNote:
      'Screenshots are genuine desktop viewport captures (1360 × 932) of the live Ruby Science Academy website after dismissing the announcement popup.',
    liveUrl: 'https://rubyscienceacademy.vercel.app/',
    layout: 'landscape',
    accent: '#0EA5E9',
    cover: '/projects/tuition-management-system/01-home.webp',
    gallery: [
      {
        src: '/projects/tuition-management-system/01-home.webp',
        alt: 'Ruby Science Academy homepage hero showing 2028 A/L Science Stream navigation, batch banner and enrollment actions',
        caption: 'Academy homepage, navigation and batch announcement banner',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
      {
        src: '/projects/tuition-management-system/02-schedule.webp',
        alt: 'Interactive weekly class timetable with day selector and batch schedules',
        caption: 'Interactive weekly timetable and batch schedule',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
      {
        src: '/projects/tuition-management-system/03-gallery.webp',
        alt: 'Learning environment photo gallery carousel',
        caption: 'Learning environment photo gallery',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
      {
        src: '/projects/tuition-management-system/04-feedback.webp',
        alt: 'Parent and student testimonials with subject tags and ratings',
        caption: 'Parent and student feedback testimonials',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
      {
        src: '/projects/tuition-management-system/05-enrollment.webp',
        alt: 'Four-step student enrollment wizard showing Student, Batch, Subjects and Summary steps',
        caption: 'Four-step student enrollment and registration wizard',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
      {
        src: '/projects/tuition-management-system/06-contact.webp',
        alt: 'Contact details with embedded Google Map, WhatsApp button and message form',
        caption: 'Contact details, campus map and message form',
        width: 1360,
        height: 932,
        captureType: 'viewport',
      },
    ],
    role: 'Project developer — confirm exact contribution before publishing',
    status: 'Project showcase',
    metaTitle: 'Tuition Management System — Ruby Science Academy | Vithusan Vijayakumar',
    metaDescription:
      'Explore the Tuition Management System built for Ruby Science Academy with Next.js, React and Supabase featuring timetables, enrollment wizard and admin panel.',
    cardCoverAlt: 'Ruby Science Academy homepage preview for the Tuition Management System',
  },
  {
    slug: 'vcollab',
    title: 'VCollab',
    displayTitle: 'VCollab',
    subtitle: 'Student–Developer Social & Project Showcase Platform',
    category: 'Social & Collaboration Platform',
    summary:
      'VCollab is a social platform connecting students with developers—helping students explore project ideas, collaborate, or purchase ready projects, while giving developers a space to showcase their work.',
    overview:
      'Built like a social network for students and builders, VCollab bridges learners who need project ideas, guidance, or ready-made solutions with developers looking to showcase their completed work. Students can discover active community projects, browse shared resources, posts, and blogs, and connect directly with developers.',
    features: [
      'Student-to-developer social connection',
      'Developer project showcase and community feed',
      'Project discovery for ideas, inspiration, or purchasing projects',
      'Shared Resources, Posts, and Blogs hubs',
      'User sign-in and free account creation',
      'Modern dashboard interfaces with interactive tools',
      'Built-in assistant interface ("Ask VCollab AI")',
    ],
    technology: ['React', 'Vite', 'Tailwind CSS'],
    technologyNote:
      'Technology tags preserved from the existing portfolio project listing.',
    statusNote:
      'Includes existing showcase mockup and desktop viewport capture from portfolio assets.',
    liveUrl: 'https://vcollab-beta.vercel.app/',
    layout: 'landscape',
    accent: '#3B82F6',
    cover: '/images/vcollab_new.webp',
    gallery: [
      {
        src: '/images/vcollab_new.webp',
        alt: 'VCollab landing page displayed on a laptop showing navigation, hero message and assistant button',
        caption: 'VCollab desktop showcase view',
        width: 1024,
        height: 682,
        captureType: 'viewport',
      },
      {
        src: '/images/vcollab.webp',
        alt: 'VCollab direct homepage view featuring hero banner, navigation and community work section',
        caption: 'VCollab homepage and community projects preview',
        width: 1200,
        height: 800,
        captureType: 'viewport',
      },
    ],
    role: 'Project developer — confirm exact contribution before publishing',
    status: 'Project showcase',
    metaTitle: 'VCollab — Student & Developer Project Platform | Vithusan Vijayakumar',
    metaDescription:
      'Explore VCollab, a social platform built with React, Vite and Tailwind CSS connecting students with developers to showcase projects, share ideas and discover ready-made solutions.',
    cardCoverAlt: 'VCollab student and developer platform displayed on a laptop screen',
  },
];

function enrichProject(project) {
  return {
    ...project,
    route: `/projects/${project.slug}`,
    screenCount: project.gallery.length,
    coverMeta:
      project.gallery.find((item) => item.src === project.cover) || project.gallery[0],
  };
}

const PERSONAL_PORTFOLIO_PROJECT = {
  slug: 'personal-portfolio',
  title: 'Personal Portfolio Website',
  displayTitle: 'Personal Portfolio Website',
  subtitle: 'Interactive Developer Portfolio & AI Assistant',
  category: 'Web Application',
  summary:
    'A modern, responsive personal portfolio website showcasing live web platforms, mobile apps, skills and CV—featuring dedicated project galleries, an AI assistant via serverless Groq proxy, and an automated contact workflow.',
  overview:
    'Built with React and Vite with Framer Motion animations, this portfolio combines a dark glassmorphism design system, reusable project detail routes with auto-sliding uncropped screenshot galleries and fullscreen lightbox, a Firestore-backed contact form wired to n8n automation, and an AI portfolio assistant powered by Groq via a secure Vercel serverless endpoint (/api/chat).',
  features: [
    'Responsive dark glassmorphism UI with custom Framer Motion animations',
    'Dynamic project detail pages with client-side routing and per-page SEO metadata',
    'Reusable auto-sliding screenshot gallery with swipe navigation, thumbnails and fullscreen lightbox',
    'AI portfolio chatbot powered by Groq API through a secure Vercel serverless proxy (/api/chat)',
    'Automated contact form backed by Firebase Firestore and n8n webhook notifications',
    'Structured CV & Technical Skills showcase with downloadable Full-Stack PDF resume',
    'Mobile-responsive navigation drawer, floating WhatsApp shortcut and reduced-motion support',
  ],
  technology: ['React', 'Vite', 'Framer Motion', 'Firebase', 'n8n', 'Groq API', 'Vercel'],
  technologyNote:
    'Verified directly from the portfolio source repository (package.json, api/chat.js, src/lib/firebase.js, src/components/Contact.jsx and vercel.json).',
  statusNote:
    'Screenshots are live desktop viewport captures of this portfolio website.',
  liveUrl: 'https://vtnport.vercel.app/',
  layout: 'landscape',
  accent: '#6366F1',
  cover: '/projects/personal-portfolio/01-hero.webp',
  gallery: [
    {
      src: '/projects/personal-portfolio/01-hero.webp',
      alt: 'Personal Portfolio Website hero section with animated typing title, navigation pill and portrait',
      caption: 'Hero section with glass navbar, portrait and quick actions',
      width: 1440,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/personal-portfolio/02-about.webp',
      alt: 'About Me section showing Software Engineering specialization, academic timeline and info cards',
      caption: 'About Me section with Software Engineering academic timeline',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/personal-portfolio/03-projects.webp',
      alt: 'Live - Applications & Platforms featured project cards grid with auto-sliding previews',
      caption: 'Live - Applications & Platforms featured project showcase',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/personal-portfolio/04-cv.webp',
      alt: 'Curriculum Vitae section with PDF download button and education card',
      caption: 'Curriculum Vitae with Full-Stack PDF download and education',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/personal-portfolio/05-contact.webp',
      alt: 'Contact section with email, LinkedIn, GitHub links and Firestore/n8n message form',
      caption: 'Contact section with Firebase Firestore and n8n automated form',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/personal-portfolio/06-project-detail.webp',
      alt: 'Project detail page showing PickOne.lk hero header and interactive screenshot gallery',
      caption: 'Reusable project detail page and interactive screenshot gallery',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
  ],
  role:
    'Creator & developer: designed and built the responsive React + Vite portfolio, created reusable project detail pages and uncropped screenshot galleries, integrated Firebase Firestore + n8n contact automation, and moved the Groq AI chatbot behind a secure Vercel serverless API endpoint.',
  status: 'Project showcase',
  metaTitle: 'Personal Portfolio Website — React & Vite | Vithusan Vijayakumar',
  metaDescription:
    'Explore Vithusan Vijayakumar’s interactive developer portfolio built with React, Vite, Framer Motion, Firebase, n8n and a serverless Groq AI assistant.',
  cardCoverAlt: 'Personal Portfolio Website hero screen showing Vithusan Vijayakumar',
};

const AXISX_STUDIO_PROJECT = {
  slug: 'axisxstudio',
  title: 'AxisX Studio',
  displayTitle: 'AxisX Studio',
  subtitle: 'Web Development & Digital Engineering Studio Website',
  category: 'Web Development Agency Website',
  summary:
    'AxisX Studio is a modern web development agency website showcasing full-stack engineering services, UI/UX design, portfolio case studies, client FAQ, and project inquiry workflows.',
  overview:
    'Built with a sleek dark aesthetic and smooth scroll-driven transitions, AxisX Studio presents its engineering services (Full-Stack Development, UI/UX Engineering, API & Backend Systems, Performance Optimization, Admin Tools & Dashboards, and Technical SEO), studio philosophy, featured case studies, process FAQ, and direct contact/WhatsApp inquiry channels for startups and businesses.',
  features: [
    'Dark modern agency landing page with subtle grid backdrop and gradient accents',
    'Engineering solutions showcase (Full-Stack, UI/UX, APIs, Performance, Admin Tools, Technical SEO)',
    'About section highlighting studio mission and core values',
    'Featured portfolio & case studies showcase with live site links',
    'Expandable FAQ accordion covering frameworks, timelines, hosting, e-commerce and SEO',
    'Client feedback submission flow and contact inquiry form',
    'Floating WhatsApp quick-contact integration and direct phone/email channels',
  ],
  technology: ['Next.js', 'React', 'Tailwind CSS', 'Technical SEO'],
  technologyNote:
    'Detected from the live website (Next.js App Router assets and CSS styling). Confirm backend/CMS/hosting details from the project repository before adding additional badges.',
  statusNote:
    'Screenshots are genuine desktop viewport captures (1360 × 932) of the live axisxstudio.com website. The public testimonials section was empty at capture time and excluded from the gallery.',
  liveUrl: 'https://axisxstudio.com/',
  layout: 'landscape',
  accent: '#3B82F6',
  cover: '/projects/axisxstudio/01-home.webp',
  gallery: [
    {
      src: '/projects/axisxstudio/01-home.webp',
      alt: 'AxisX Studio homepage hero featuring Engineering Digital Excellence for Modern Brands and call-to-action buttons',
      caption: 'Homepage hero with navigation, gradient headline and primary actions',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/axisxstudio/02-services.webp',
      alt: 'Engineering Solutions service grid covering Full-Stack Development, UI/UX, APIs, Performance, Admin Tools and Technical SEO',
      caption: 'Engineering solutions and service cards grid',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/axisxstudio/03-about.webp',
      alt: 'About AxisX Studio section presenting studio mission, overview cards and core engineering principles',
      caption: 'About AxisX Studio mission and core engineering values',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/axisxstudio/04-projects.webp',
      alt: 'Featured portfolio and case studies section displaying the Ruby Science Academy project card',
      caption: 'Featured portfolio & case studies showcase',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/axisxstudio/05-faq.webp',
      alt: 'Frequently asked questions accordion covering frameworks, timelines, hosting, e-commerce and SEO',
      caption: 'Process FAQ accordion covering stack, timelines and SEO',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
    {
      src: '/projects/axisxstudio/06-contact.webp',
      alt: 'Contact section with studio email, phone, HQ location, WhatsApp link and project inquiry form',
      caption: 'Contact channels and project inquiry form',
      width: 1360,
      height: 932,
      captureType: 'viewport',
    },
  ],
  role: 'Project developer — confirm exact contribution before publishing',
  status: 'Project showcase',
  metaTitle: 'AxisX Studio — Web Development Agency Website | Vithusan Vijayakumar',
  metaDescription:
    'Explore AxisX Studio (axisxstudio.com), a modern Next.js and Tailwind CSS web development agency site showcasing engineering services, case studies, FAQ and project inquiries.',
  cardCoverAlt: 'AxisX Studio homepage hero screen',
};

const LEGALEASE_PROJECT = {
  slug: 'legalease',
  title: 'LegalEase',
  displayTitle: 'LegalEase Admin Console',
  subtitle: 'AI-Based Legal Service Management System',
  category: 'AI Platform & Admin Console',
  summary:
    'An AI-based legal service management system powered by multi-agent workflows—including Document, Schedule/Booking, and Lawyer Recommendation agents—paired with a separate client mobile app.',
  overview:
    'LegalEase streamlines law-firm operations through an executive admin console built with React, C# .NET (ASP.NET Core 9), LangChain/LangGraph agentic AI workflows with RAG, and cloud PostgreSQL on Neon. Staff manage documentation filings, AI-assisted lawyer matching, workforce and hiring intelligence, consultation bookings, clerk assignments, service templates, and client records. Clients interact through a separate companion mobile app project.',
  features: [
    'Multi-agent AI architecture (Document Agent, Schedule / Booking Agent, and Lawyer Recommendation Agent)',
    'RAG-powered legal requirement interpretation and LangChain / LangGraph workflows',
    'Documentation requests hub with uploaded proof counts, missing-document tracking and clerk assignments',
    'AI Lawyer Matching workflow matching client legal requirements with eligible lawyers and available slots',
    'Workforce & Hiring Intelligence analyzing demand vs. lawyer capacity with AI hiring content generation',
    'Booking & Appointment Management with status filters, rescheduling and audit controls',
    'Lawyer & Legal Service Management across lawyers, practice areas and legal services',
    'Documentation Services template manager defining required client proof checklists',
    'Service Requests tracking queue with priority and status workflows',
    'Clerk Management and Client Management registries with workload visibility',
    'Authenticated staff portal alongside a public website and a separate client mobile app project',
  ],
  technology: ['React', 'C# .NET', 'LangChain', 'LangGraph', 'RAG', 'PostgreSQL (Neon)'],
  technologyNote:
    'Stack provided by project author (React, C# .NET, LangChain, RAG, Neon cloud PostgreSQL); ASP.NET Core 9 and LangGraph Agentic AI are also shown in the live admin console footer.',
  statusNote:
    'Live Website links to the public LegalEase site; staff/admin access remains authenticated and credentials are not stored or published. LegalEase includes a separate client mobile application project. Screenshots are genuine 1440 × 900 captures of the live admin portal and contain test/sample records at capture time.',
  liveUrl: 'https://legalease-nu.vercel.app/',
  layout: 'landscape',
  accent: '#F59E0B',
  cover: '/projects/legalease/01-documentation-requests.webp',
  gallery: [
    {
      src: '/projects/legalease/01-documentation-requests.webp',
      alt: 'LegalEase Documentation Requests operations hub showing live KPI cards, status filters and client filing table',
      caption: 'Documentation Requests operations hub with live KPIs, filters and clerk assignments',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/02-ai-lawyer-matching.webp',
      alt: 'AI Lawyer Matching console showing selected client and legal requirement analysis input',
      caption: 'AI Lawyer Matching workflow for legal requirement interpretation and recommendations',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/03-workforce-intelligence.webp',
      alt: 'Workforce and Hiring Intelligence screen comparing 30-day demand against capacity with AI hiring content generation',
      caption: 'Workforce & Hiring Intelligence analyzing demand, capacity and AI hiring needs',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/04-appointments.webp',
      alt: 'Booking and Appointment Management view displaying confirmed and requested client consultations with reschedule and audit actions',
      caption: 'Booking & Appointment Management with schedule filters, rescheduling and audit logs',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/05-lawyers.webp',
      alt: 'Lawyer and Legal Service Management directory listing active lawyers, practice areas, license numbers and available slots',
      caption: 'Lawyer & Legal Service Management directory and slot coverage',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/06-practice-areas.webp',
      alt: 'Practice Areas management list categorizing Corporate, Criminal and Family law for AI recommendations',
      caption: 'Practice Areas used to classify lawyers, services and AI recommendations',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/07-legal-services.webp',
      alt: 'Legal Services catalog mapping services to practice areas and eligible lawyer counts',
      caption: 'Legal Services catalog with practice area filters and eligible lawyer counts',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/08-documentation-services.webp',
      alt: 'Documentation Services Template Management cards showing required proof checklists for legal filings',
      caption: 'Documentation Services template manager defining required proof checklists',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/09-service-requests.webp',
      alt: 'Service Requests queue with submitted, in-progress and awaiting-review counters and status actions',
      caption: 'Service Requests tracking queue with priority and status controls',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/10-clerks.webp',
      alt: 'Clerk Management view showing active clerks, departments, task workloads and ASP.NET Core 9 / LangGraph Agentic AI footer',
      caption: 'Clerk Management with department assignments and active workload counts',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/11-clients.webp',
      alt: 'Client Management registry showing registered customers, account roles and filing counts',
      caption: 'Client Management registry and filing activity overview',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
    {
      src: '/projects/legalease/12-staff-login.webp',
      alt: 'LegalEase staff sign-in portal with dark navy branding and authorised access notice',
      caption: 'Staff authentication portal for authorised legal personnel',
      width: 1440,
      height: 900,
      captureType: 'viewport',
    },
  ],
  role:
    'Project developer — confirm exact contribution across backend, multi-agent AI, admin console and companion client mobile app before publishing.',
  status: 'Project showcase',
  metaTitle: 'LegalEase — AI Legal Service Management | Vithusan Vijayakumar',
  metaDescription:
    'Explore LegalEase, an AI-based legal service management system built with React, C# .NET, LangChain/LangGraph, RAG and Neon PostgreSQL featuring multi-agent workflows.',
  cardCoverAlt: 'LegalEase Admin Console Documentation Requests operations hub',
};

const PROJECT_ORDER = [
  'myday-mobile',
  'pickone',
  'pickone-admin',
  'haveitall',
  'tuition-management-system',
  'myday-admin',
  'legalease',
  'axisxstudio',
  'personal-portfolio',
  'vcollab',
];

const allFeaturedProjects = [
  ...rawProjects.map((project) => {
    const override = PROJECT_OVERRIDES[project.slug] || {};
    // Intentionally omit referenceUrl so private/unverified admin URLs are never exposed
    const { referenceUrl: _omittedReferenceUrl, ...safeBase } = project;
    void _omittedReferenceUrl;

    return enrichProject({
      ...safeBase,
      ...override,
      // Always preserve exact source-of-truth gallery, cover, dimensions, layout, and liveUrl from projects.json
      cover: project.cover,
      gallery: project.gallery,
      layout: project.layout,
      accent: project.accent,
      liveUrl: project.liveUrl,
      technology: override.technology || project.technology,
      role: override.role || project.role,
    });
  }),
  enrichProject(PICKONE_ADMIN_PROJECT),
  enrichProject(LEGALEASE_PROJECT),
  enrichProject(AXISX_STUDIO_PROJECT),
  enrichProject(PERSONAL_PORTFOLIO_PROJECT),
  ...ADDITIONAL_PROJECTS.map(enrichProject),
];

export const FEATURED_PROJECTS = [...allFeaturedProjects].sort((a, b) => {
  const indexA = PROJECT_ORDER.indexOf(a.slug);
  const indexB = PROJECT_ORDER.indexOf(b.slug);
  const rankA = indexA === -1 ? PROJECT_ORDER.length : indexA;
  const rankB = indexB === -1 ? PROJECT_ORDER.length : indexB;
  return rankA - rankB;
});

export function getFeaturedProjectBySlug(slug) {
  return FEATURED_PROJECTS.find((p) => p.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  const index = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? FEATURED_PROJECTS[index - 1] : FEATURED_PROJECTS[FEATURED_PROJECTS.length - 1];
  const next = index < FEATURED_PROJECTS.length - 1 ? FEATURED_PROJECTS[index + 1] : FEATURED_PROJECTS[0];
  return { prev, next };
}
