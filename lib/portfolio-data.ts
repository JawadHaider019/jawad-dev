export const profileData = {
  name: 'Jawad Haider',
  title: 'Full-Stack Developer',
  avatar: '/Me.jpeg',
  email: 'jawadhaider7168@gmail.com',
  phone: '+92 320 5917168',
  whatsapp: 'https://wa.me/923205917168',
  location: 'Dhako Road, Street 17, Chakwal',
}

export const aboutData = {
  description: [
    'Full-Stack Developer with 2+ years of experience building production web applications, marketplaces, eCommerce stores, and CMS/CRM portals using Next.js, React.js, Node.js, Express.js, PostgreSQL (Prisma), and MongoDB.',
    'Experienced in end-to-end delivery from responsive Tailwind CSS & Motion/GSAP interfaces to scalable REST APIs, real-time features, and production deployments across Vercel, Render, Hostinger, IONOS, and Strato (both VPS and managed hosting).',
  ],
  services: [
    {
      icon: 'Code',
      title: 'Full-Stack Development',
      description: 'Building scalable web platforms, marketplaces, eCommerce stores, and CMS/CRM portals with Next.js, React.js, Node.js, Express.js, PostgreSQL, Prisma, and MongoDB.',
    },
    {
      icon: 'Smartphone',
      title: 'Frontend & Responsive UI/UX',
      description: 'Crafting pixel-perfect, GDPR-compliant, responsive interfaces and smooth animations with Next.js, React.js, Tailwind CSS, Motion/Framer Motion, and GSAP.',
    },
    {
      icon: 'Zap',
      title: 'RESTful API & Backend Systems',
      description: 'Designing and integrating secure REST APIs, PostgreSQL & MongoDB schemas, Stripe payments, real-time Socket.io workflows, and automated email systems.',
    },
    {
      icon: 'PenTool',
      title: 'Cloud, VPS & Server Deployment',
      description: 'Deploying, configuring, and optimizing production apps across Vercel, Render, Hostinger, IONOS, and Strato (VPS & non-VPS hosting) with SSL, domains, and performance tuning.',
    },
  ],
}

export const resumeData = {
  education: [
    {
      title: 'Bachelor of Information Technology',
      period: '2021 — 2025',
      institution: 'University of Chakwal',
      description:
        'Focused on web technologies, database management, software architecture, and full-stack software development.',
    },
    {
      title: 'Intermediate in Computer Science',
      period: '2019 — 2021',
      institution: 'Royal College of Science',
      description: 'Studied computer science fundamentals, programming concepts, mathematics, and analytical logic.',
    },
  ],
  experience: [
    {
      title: 'Full Stack Developer — Webmavien',
      period: 'Aug 2025 — Present',
      startDate: '2025-08',
      description:
        'Developed and maintained full-stack marketplaces, insurance calculators, corporate websites, eCommerce platforms, and CMS/CRM admin portals using Next.js, React.js, Node.js, Express.js, PostgreSQL (Prisma), and MongoDB. Managed production deployments, domains, SSL, and server configurations across Vercel, Render, Hostinger, IONOS, and Strato (VPS and shared hosting).',
    },
    {
      title: 'Frontend Developer — RidenTech',
      period: 'Jan 2025 — June 2025',
      startDate: '2025-01',
      endDate: '2025-06',
      description:
        'Developed and maintained responsive web applications and admin dashboards using React.js, Tailwind CSS, and Framer Motion. Built reusable UI components, implemented modern animations, and converted Figma designs into pixel-perfect interfaces.',
    },
    {
      title: 'Frontend Developer — Itimium Business Solutions',
      period: 'July 2024 — Dec 2024',
      startDate: '2024-07',
      endDate: '2024-12',
      description:
        'Learned frontend development from HTML, CSS, and JavaScript to building modern web applications with React.js and Tailwind CSS. Developed responsive UI/UX, built reusable components, integrated REST APIs, and strengthened Git and teamwork skills.',
    },
  ],
  certifications: [
    {
      title: 'React ',
      issuer: 'Meta',
      description:
        'Learned the fundamentals of building interactive UIs with React, including components, props, state, and JSX.',
    },
    {
      title: 'MERN Stack',
      issuer: 'NAVTTC',
      description:
        'Covered frontend and backend development using MongoDB, Express.js, React.js, and Node.js. Gained hands-on experience building full-stack web applications.',
    },
  ],
  skills: [
    { name: 'Next.js & React.js', level: 95 },
    { name: 'Node.js & Express.js', level: 90 },
    { name: 'JavaScript (ES6+) & HTML5/CSS3', level: 95 },
    { name: 'PostgreSQL, Prisma & MongoDB', level: 90 },
    { name: 'Tailwind CSS, Motion & GSAP', level: 95 },
    { name: 'RESTful APIs & Backend Architecture', level: 90 },
    { name: 'Deployment & Servers: Vercel, Render, Hostinger, IONOS & Strato (VPS / Shared)', level: 90 },
    { name: 'Git, Postman & Production DevOps', level: 85 },
  ],
}

export const portfolioData = {
  categories: ['all', 'fullstack', 'frontend'],
  projects: [
    {
      title: 'Dog-Camper – Dog-Friendly Motorhome Rental Platform',
      category: 'fullstack',
      image: '/dog-camper.png',
      description:
        'Full-stack dog-friendly motorhome and caravan rental platform for Dog-Camper (DS-Caravaning GmbH) featuring cinematic scroll-driven animations. Built with Next.js 15, React 19, Tailwind CSS v4, Motion, Lenis smooth scrolling, and an Express.js + PostgreSQL API with Sharp WebP image compression. Includes a pinned multi-screen hero animation, curtain footer stage, fleet showcases, seasonal pricing and availability calendars, a Ratgeber blog, and a role-based admin CMS with restore points.',
      tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Motion', 'Lenis', 'Node.js', 'Express.js', 'PostgreSQL'],
      liveUrl: 'https://dog-camper.de/',
    },
    {
      title: 'CVB-Office – Digital Rental Management Platform',
      category: 'fullstack',
      image: '/cvb-office.png',
      description:
        'Official landing page, CMS, and CRM lead-management platform for CVB-Office by the Caravan-Vermieter-Bund (CVB). Built with Next.js 15, React 19, Tailwind CSS v4, Motion, and a Node.js/Express REST API backed by PostgreSQL & Prisma ORM. Features an interactive pricing calculator, QR-code pre-briefing workflows, admin CMS/CRM portal, rate limiting, and automated email alerts.',
      tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Motion', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
      liveUrl: 'https://cvb-office.de/',
    },
    {
      title: 'CVB Insurance – SelbstfahrerVermietversicherung.online',
      category: 'fullstack',
      image: '/cvb-insurance.png',
      description:
        'Specialized self-drive rental insurance platform and live tariff calculator for motorhomes and caravans by the Caravan-Vermieter-Bund (CVB). Built with Next.js 16, React 19, Tailwind CSS v4, Motion, Node.js, Express.js, and PostgreSQL. Features real-time CVB-Plus, CVB-Premium, and CVB-Flex rate calculations, plan comparisons, QR code integration, and quote inquiry workflows.',
      tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Motion', 'Node.js', 'Express.js', 'PostgreSQL'],
      liveUrl: 'https://selbstfahrervermietversicherung.online/',
    },
    {
      title: 'DS-Caravaning GmbH – Corporate Portal',
      category: 'frontend',
      image: '/ds-caravaning.png',
      description:
        'Static, GDPR-compliant corporate showcase for DS-Caravaning GmbH, highlighting specialized motorhome and caravan rental initiatives across Germany. Built with Next.js 15 (static export), React 19, Tailwind CSS v4, and Motion with zero runtime tracking or external font requests.',
      tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Motion'],
      liveUrl: 'https://ds-caravaning.de/',
    },
    {
      title: 'Campuna – Camping Marketplace',
      category: 'fullstack',
      image: '/campuna.png',
      description:
        'Full-stack camping marketplace for buying, selling, and renting motorhomes, caravans, gear, and campsites across Germany. Built with Next.js 16, React 19, Tailwind CSS, Framer Motion, Node.js, Express.js, Prisma, and PostgreSQL. Features advanced search & filtering, real-time messaging with Socket.io, Stripe payments, favorites, booking workflows, and an admin dashboard.',
      tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
      liveUrl: 'https://campuna.de/',
    },
    {
      title: 'Legacy Furniture E-commerce & Admin Portal',
      category: 'fullstack',
      image: '/legacy.png',
      description:
        'Startup project focused on selling high-quality custom furniture online. Mobile-responsive eCommerce store built with React.js and Tailwind CSS, backed by Node.js, Express.js, and MongoDB with a dedicated admin panel.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      liveUrl: 'https://legacy-furniture.co.uk',
      adminUrl: 'https://admin-legacy-furniture.vercel.app',
    },

    {
      title: 'WebMavien – Corporate Website',
      category: 'frontend',
      image: '/webmavien.png',
      description:
        'Modern, high-performance corporate website built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion. Features interactive case studies, service showcases, blog, testimonials, FAQs, and Calendly booking integration.',
      tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://webmavien.com/',
    },
    {
      title: 'EstimateHub – Construction Estimating Services',
      category: 'fullstack',
      image: '/estimatehub.png',
      description:
        'Full-service construction estimating web platform delivering bid-ready quantity takeoffs and CSI MasterFormat cost estimates for general contractors, subcontractors, developers, and owners. Built with Next.js, React, Tailwind CSS, Motion, Node.js, Express.js, and Nodemailer. Features transparent pricing packages, trade category showcases (MEP, Concrete, Structural, Civil), and an interactive quote request system with file upload.',
      tech: ['Next.js', 'Tailwind CSS', 'Motion', 'Node.js', 'Express.js', 'Nodemailer'],
      liveUrl: 'https://estimatehub.org/',
    },
    {
      title: 'Pureclay Olive Oil E-commerce',
      category: 'fullstack',
      image: '/pureclay.webp',
      description:
        'Startup project promoting natural and organic olive oil online. Built mobile-responsive frontend with React.js and Tailwind, backend with Node.js/Express, and admin panel for content management.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      liveUrl: 'https://pureclay.org/',
    },
    {
      title: 'Ridentech Corporate Website',
      category: 'frontend',
      image: '/ridentech.png',
      description:
        'Official corporate website for Ridentech built with React.js, Tailwind CSS, and GSAP animations, optimized for performance, accessibility, and cross-device compatibility.',
      tech: ['React.js', 'Tailwind CSS', 'GSAP'],
      liveUrl: 'https://ridentech.vercel.app/',
    },
    {
      title: 'RidenOnline Ride-Sharing Platform',
      category: 'frontend',
      image: '/ridenonline.png',
      description:
        'Responsive ride-sharing platform enabling users to book and manage rides online with Google Maps integration, trip management, authentication flows, and dynamic REST API integration.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Google Maps API', 'REST API'],
      liveUrl: 'https://ridenonline.vercel.app/',
    },
    {
      title: 'RidenOnline Admin Portal',
      category: 'frontend',
      image: '/ridenadmin.png',
      description:
        'Modern, responsive admin dashboard for managing users, drivers, rides, bookings, and platform operations with Recharts analytics, data tables, search, filtering, and role-based interfaces.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'REST API'],
      liveUrl: 'https://ridenadmin.vercel.app/',
    },
    {
      title: 'Natura Bliss – Organic Personal Care Brand',
      category: 'fullstack',
      image: '/natualbliss.png',
      description:
        'Full-stack e-commerce platform and admin portal for Natura Bliss, a Pakistani cold-pressed oils and herbal skincare brand. Built with React.js, Vite, Tailwind CSS, Framer Motion, and GSAP animations, backed by a Node.js, Express.js, and MongoDB API with Cloudinary media management. Features SEO/GEO prerendering, product and category showcases, Cash on Delivery checkout, PDF/Excel order exports, and a Chart.js admin dashboard.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
      liveUrl: 'https://naturabliss.pk/',
    },
    {
      title: 'United Mercy – Global Collaboration Platform',
      category: 'frontend',
      image: '/unitedmercy.png',
      description:
        'Frontend redesign for United Mercy, a global online collaboration platform for the Muslim world. Built with React.js, Tailwind CSS, and Framer Motion. Features faith-guided principle showcases, interactive Unity vs Uniformity ecosystem models, audited field initiatives, and responsive humanitarian portal UI.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://united-mercy.vercel.app/',
    },
    {
      title: 'Rishad Mateen & Company – Global Fresh Produce Platform',
      category: 'frontend',
      image: '/rmc.png',
      description:
        'Corporate fresh produce export platform for Rishad Mateen & Company (Est. 1986). Built with HTML5, Tailwind CSS, and JavaScript. Features interactive impact data metrics (98k+ acres, 67k+ farms, 40+ countries), HWT mango processing plant showcase with quarantine approvals (UK, USA, Iran, Australia), founder vision story, product catalog, and comprehensive quote request system.',
      tech: ['HTML5', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://r-m-c.vercel.app/',
    },
  ],
}

export const contactData = {
  email: 'jawadhaider7168@gmail.com',
  phone: '+92 320 5917168',
  whatsapp: 'https://wa.me/923205917168',
  location: 'Dhako Road, Street 17, Chakwal, Pakistan',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Dhako%20Road%20Street%2017%20Chakwal%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed',
}

/**
 * Calculates total worked experience in years and months up to `referenceDate` (inclusive of start/end months).
 */
export function getTotalExperienceLabel(referenceDate: Date = new Date()): string {
  const currentYear = referenceDate.getFullYear()
  const currentMonth = referenceDate.getMonth() + 1

  const totalMonths = resumeData.experience.reduce((sum, role) => {
    const [startYear, startMonth] = role.startDate.split('-').map(Number)
    const [endYear, endMonth] = role.endDate
      ? role.endDate.split('-').map(Number)
      : [currentYear, currentMonth]

    const months = (endYear - startYear) * 12 + (endMonth - startMonth) + 1
    return sum + Math.max(0, months)
  }, 0)

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []
  if (years > 0) parts.push(`${years} ${years === 1 ? 'Year' : 'Years'}`)
  if (months > 0) parts.push(`${months} ${months === 1 ? 'Month' : 'Months'}`)

  return parts.join(' ') || '0 Months'
}

/**
 * Formats the shipped project count dynamically from `portfolioData.projects`.
 */
export function getShippedProjectsLabel(): string {
  return `${portfolioData.projects.length}+ Shipped`
}

