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
      'The MyDay Admin Console centralizes telemetry views, APK release management, website reach tracking, feature adoption analytics, reminder tune management, user account navigation and live backend health probes in a desktop-oriented web console. Access to the admin console URL is intentionally kept private until authorization and publishing permission are verified.',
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
      'The live admin dashboard link is intentionally hidden pending access control and permission verification. Captured screenshots reflect actual states at capture time, including an empty account directory and observed diagnostic probe statuses.',
    isPrivateUrl: true,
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
    cover: '/images/vcollab_new.jpg',
    gallery: [
      {
        src: '/images/vcollab_new.jpg',
        alt: 'VCollab landing page displayed on a laptop showing navigation, hero message and assistant button',
        caption: 'VCollab desktop showcase view',
        width: 1024,
        height: 682,
        captureType: 'viewport',
      },
      {
        src: '/images/vcollab.png',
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

export const FEATURED_PROJECTS = [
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
  ...ADDITIONAL_PROJECTS.map(enrichProject),
];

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
