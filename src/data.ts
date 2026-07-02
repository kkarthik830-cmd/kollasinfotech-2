/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ServiceItem,
  IndustryItem,
  TechItem,
  ProcessStep,
  PortfolioItem,
  TestimonialItem,
  BlogPostItem,
  FAQItem,
  JobOpening
} from "./types";

export const COMPANY_INFO = {
  name: "Kollas Infotech",
  tagline: "Empowering Businesses Through Technology",
  phone: "+91 82470 65367", // Standard premium representation
  email: "info@kollasinfotech.com",
  salesEmail: "sales@kollasinfotech.com",
  careersEmail: "careers@kollasinfotech.com",
  address: "Santhosh Nagar, Near L.B.Nagar, Hyderabad.",
  hours: "Monday - Saturday: 9:00 AM - 6:30 PM (IST)",
  socials: {
    facebook: "https://facebook.com/kollasinfotech",
    twitter: "https://twitter.com/kollasinfotech",
    linkedin: "https://linkedin.com/company/kollasinfotech",
    instagram: "https://instagram.com/kollasinfotech",
    github: "https://github.com/kollasinfotech"
  }
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Build robust, high-converting digital doors for your business. We craft custom websites tailored for specific niches with lightning-fast load times, flawless responsiveness, and stellar conversion architectures.",
    category: "web",
    iconName: "Globe",
    popular: true,
    subServices: [
      "Corporate & Enterprise Websites",
      "Business & Startup Portals",
      "School, College & Educational Websites",
      "Hospital & Healthcare Platforms",
      "Real Estate Listings & Directories",
      "Hotel & Restaurant Booking Sites",
      "Personal & Professional Portfolios",
      "High-Converting Landing Pages",
      "E-Commerce Web Stores",
      "SaaS & Web Application Portals"
    ]
  },
  {
    id: "android-dev",
    title: "Android App Development",
    description: "Capture the massive Indian and global mobile market. We build feature-rich, high-performance native and cross-platform Android apps designed to scale seamlessly across millions of devices.",
    category: "mobile",
    iconName: "Smartphone",
    subServices: [
      "Native Android (Kotlin & Java)",
      "Modern Jetpack Compose UI",
      "Hybrid & Cross-Platform (Flutter / React Native)",
      "B2B Enterprise Mobile Applications",
      "Educational & E-Learning Apps",
      "Healthcare & Patient Management Apps",
      "On-Demand Delivery & Food Apps",
      "On-Demand Taxi & Logistics Platforms"
    ]
  },
  {
    id: "ios-dev",
    title: "iOS App Development",
    description: "Launch premium iOS experiences with exquisite designs and high efficiency. Our Swift experts deliver flawless applications that elevate your brand and capture premium audiences.",
    category: "mobile",
    iconName: "Apple",
    subServices: [
      "Native iOS Development (Swift & SwiftUI)",
      "High-Performance Cross-Platform Apps",
      "Apple Store Optimization (ASO)",
      "iOS SDK Integrations",
      "Universal iPad & Apple Watch Apps"
    ]
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    description: "Automate manual bottlenecks and streamline your operational pipelines. From advanced custom ERPs to custom healthcare systems, we build software that fits your exact workflow.",
    category: "software",
    iconName: "Cpu",
    popular: true,
    subServices: [
      "Custom Enterprise Resource Planning (ERP)",
      "Customer Relationship Management (CRM)",
      "Billing, Invoicing & GST Software",
      "Inventory & Warehousing Solutions",
      "Comprehensive School ERP & Management Systems",
      "Hospital & Clinic Management Software",
      "Custom SaaS Product Engineering",
      "API Integrations & System Migrations"
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Do not just exist online—dominate your market. Our metrics-driven digital marketing specialists craft laser-targeted acquisition funnels that maximize your ROI and skyrocket sales.",
    category: "marketing",
    iconName: "Megaphone",
    subServices: [
      "Search Engine Optimization (SEO)",
      "Google Business Profile (Local SEO) Optimization",
      "Google Search & Display Ads (PPC)",
      "Meta Ads (Facebook & Instagram Ads)",
      "Professional LinkedIn B2B Marketing",
      "Targeted WhatsApp Business Marketing",
      "Content Strategy & Copywriting",
      "Email Marketing & Lead Nurturing Campaigns"
    ]
  },
  {
    id: "branding-design",
    title: "Branding & Graphic Design",
    description: "Establish a cohesive and captivating visual brand identity that builds instant trust and positions your business as an industry authority.",
    category: "branding",
    iconName: "Palette",
    subServices: [
      "Premium Logo Design & Identity Kits",
      "High-Engagement Social Media Graphics",
      "Professional Business Brochures & Pamphlets",
      "Custom Business Cards (Visiting Cards)",
      "Corporate Guidelines & Stationary Design",
      "Product Packaging & Vector Illustrations"
    ]
  }
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "education",
    name: "Education & Academics",
    iconName: "GraduationCap",
    description: "School ERPs, university portals, interactive virtual learning environments, and custom student management systems."
  },
  {
    id: "healthcare",
    name: "Healthcare & Hospitals",
    iconName: "Activity",
    description: "Clinic management tools, patient appointment systems, doctor scheduling app integrations, and custom EMR software."
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    iconName: "ShoppingBag",
    description: "Digital retail storefronts, cloud-based inventory trackers, and seamless payment gateway-ready designs."
  },
  {
    id: "realestate",
    name: "Real Estate & Construction",
    iconName: "Building",
    description: "Exquisite property catalogs, interactive project listings, CRM tools for lead tracking, and construction management suites."
  },
  {
    id: "restaurants",
    name: "Restaurants & Hotels",
    iconName: "Utensils",
    description: "QR-code smart menu integrations, online tables booking, food delivery trackers, and guest hospitality management."
  },
  {
    id: "finance",
    name: "Finance & Fintech",
    iconName: "DollarSign",
    description: "Calculators, secure account ledger layouts, GST compliance billing apps, and intuitive personal finance visualizers."
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    iconName: "Factory",
    description: "Supply chain visualizers, inventory asset logs, manufacturing dashboard designs, and performance reports."
  },
  {
    id: "startups",
    name: "Startups & Disruptors",
    iconName: "Zap",
    description: "Rapid MVP prototyping, modular architectures, fast-loading landing pages, and growth-hacking SEO analytics."
  }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    step: 1,
    title: "Requirement Analysis",
    description: "We dive deep into your business goals, target audience, and workflow requirements to draft a crystal-clear feature blueprint.",
    duration: "Week 1"
  },
  {
    step: 2,
    title: "Planning & Strategy",
    description: "We outline the technology stack, project milestones, wireframes, and sitemap to ensure perfect structural alignment.",
    duration: "Week 2"
  },
  {
    step: 3,
    title: "UI/UX Design",
    description: "We design modern, premium, high-fidelity prototypes on Figma, matching your brand colors and prioritizing flawless usability.",
    duration: "Weeks 3-4"
  },
  {
    step: 4,
    title: "Development & Coding",
    description: "Our certified developers turn approved designs into clean, modular, and optimized code, maintaining extreme security and responsiveness.",
    duration: "Weeks 5-8"
  },
  {
    step: 5,
    title: "Testing & QA",
    description: "We run rigid multi-device responsive checks, unit testing, loading speed optimizations, and security audits to ensure bug-free operation.",
    duration: "Week 9"
  },
  {
    step: 6,
    title: "Deployment & Launch",
    description: "We configure secure hosting, deploy your product to the live server, register domain mappings, and publish mobile apps to respective Stores.",
    duration: "Week 10"
  },
  {
    step: 7,
    title: "Support & Maintenance",
    description: "We provide dedicated post-launch support, real-time performance monitoring, and regular backups to keep your system ahead of the curve.",
    duration: "Ongoing"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "devs",
    title: "Experienced Developers",
    description: "Our core engineering team possesses extensive expertise across modern frameworks and enterprise deployments.",
    iconName: "Users"
  },
  {
    id: "price",
    title: "Affordable Pricing",
    description: "Get high-end premium software matching international standards, customized for Indian budget expectations and startups.",
    iconName: "IndianRupee"
  },
  {
    id: "tech",
    title: "Latest Technologies",
    description: "We avoid outdated stacks. We build using cutting-edge tools like React, Next.js, Flutter, and serverless architectures.",
    iconName: "CheckCircle"
  },
  {
    id: "resp",
    title: "Responsive Designs",
    description: "Your users access from mobile, tablets, laptops, and ultra-wide screens. Our UI fits every viewport flawlessly.",
    iconName: "Layout"
  },
  {
    id: "seo",
    title: "SEO-First Approach",
    description: "We write clean semantic HTML with structured schemas, meta-tags, and optimized Core Web Vitals to rank higher on Google.",
    iconName: "TrendingUp"
  },
  {
    id: "fast",
    title: "Fast Delivery",
    description: "Our agile sprint-based milestone workflows ensure we deliver high-quality code strictly within promised timelines.",
    iconName: "Zap"
  },
  {
    id: "support",
    title: "Dedicated Support",
    description: "We are always a call or WhatsApp message away. Enjoy proactive support and quick solutions to maintain high uptime.",
    iconName: "Headphones"
  },
  {
    id: "comms",
    title: "Transparent Communication",
    description: "No hidden charges, no jargon overload. We provide comprehensive milestone breakdowns and weekly updates.",
    iconName: "MessageSquare"
  },
  {
    id: "india",
    title: "Indian Market Expertise",
    description: "We deeply understand India's digital ecosystem—including GST structures, local SEO, mobile behavior, and payment ecosystems.",
    iconName: "ShieldAlert" // Using a generic icon, we can map to Flag or Shield
  },
  {
    id: "satis",
    title: "Customer Satisfaction",
    description: "We work iteratively based on client feedback. Our 98%+ client retention rate speaks for our dedication.",
    iconName: "Smile"
  }
];

export const TECHNOLOGIES_DATA: TechItem[] = [
  // Frontend
  { name: "React", category: "frontend", iconName: "Atom", rating: 95 },
  { name: "Next.js", category: "frontend", iconName: "Globe", rating: 90 },
  { name: "HTML5", category: "frontend", iconName: "Code", rating: 98 },
  { name: "CSS3 & Tailwind", category: "frontend", iconName: "Palette", rating: 95 },
  { name: "JavaScript (ES6+)", category: "frontend", iconName: "FileJson", rating: 94 },
  
  // Mobile
  { name: "Flutter", category: "mobile", iconName: "Layers", rating: 92 },
  { name: "Android Native", category: "mobile", iconName: "Smartphone", rating: 88 },
  { name: "Kotlin & Compose", category: "mobile", iconName: "Code2", rating: 85 },
  { name: "Swift & SwiftUI", category: "mobile", iconName: "Apple", rating: 80 },

  // Backend & DB
  { name: "Node.js", category: "backend_db", iconName: "Server", rating: 90 },
  { name: "PHP & Laravel", category: "backend_db", iconName: "Feather", rating: 85 },
  { name: "Python", category: "backend_db", iconName: "Terminal", rating: 82 },
  { name: "Firebase", category: "backend_db", iconName: "Flame", rating: 93 },
  { name: "MySQL", category: "backend_db", iconName: "Database", rating: 88 },
  { name: "MongoDB", category: "backend_db", iconName: "HardDrive", rating: 86 },

  // Tools & Design
  { name: "AWS Cloud", category: "tools_design", iconName: "Cloud", rating: 84 },
  { name: "GitHub", category: "tools_design", iconName: "GitBranch", rating: 95 },
  { name: "Figma", category: "tools_design", iconName: "PenTool", rating: 96 },
  { name: "Adobe Photoshop", category: "tools_design", iconName: "Image", rating: 90 },
  { name: "Adobe Illustrator", category: "tools_design", iconName: "Compass", rating: 88 }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Apex Multi-Specialty Hospital Portal",
    category: "web",
    description: "A secure, fully responsive healthcare portal for patients to book appointments, consult online, and download test reports with visual analytics.",
    clientType: "Hospital & Medical Care Center",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Clinic ERP Integration"]
  },
  {
    id: "port-2",
    title: "Gurukul Global School ERP & Portal",
    category: "software",
    description: "An end-to-end institutional management software handling admissions, fee payments, class logs, examinations, and student progress metrics.",
    clientType: "Educational Institution",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80",
    tags: ["Laravel", "MySQL", "Tailwind CSS", "SMS & WhatsApp Integrations"]
  },
  {
    id: "port-3",
    title: "ZestyBites - Food Delivery & Ordering App",
    category: "mobile",
    description: "A fast-loading mobile application for food ordering featuring real-time GPS tracking, dual dark theme layouts, and seamless Razorpay gateways.",
    clientType: "Restaurant & QSR Chain",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    tags: ["Flutter", "Firebase", "Node.js", "Google Maps API"]
  },
  {
    id: "port-4",
    title: "Sunderam Realtors - Listings & CRM",
    category: "web",
    description: "High-end visual listings and CRM integration that streamlines lead capture, agent dispatch, and virtual property walkthrough scheduling.",
    clientType: "Real Estate & Construction Firm",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
    tags: ["Next.js", "Tailwind CSS", "Figma Design", "CRM Webhooks"]
  },
  {
    id: "port-5",
    title: "E-Kart - Multi-Vendor Marketplace",
    category: "web",
    description: "An optimized e-commerce superstore handling millions of visits, integrated inventory tracking, and dynamic pricing filters.",
    clientType: "Retail Enterprise",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"]
  },
  {
    id: "port-6",
    title: "HyperLocal Hypermarket Campaign",
    category: "marketing",
    description: "A massive, hyper-targeted local SEO and Google Ads/Meta Ads performance campaign that increased physical store visits by 240% in Bengaluru.",
    clientType: "Supermarket & Retail Group",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    tags: ["Google Ads", "Meta Ads", "Local SEO", "WhatsApp Funnel"]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Dr. Rajesh Sharma",
    designation: "Chief Director",
    company: "CareOne Multi-Specialty Hospital",
    review: "Kollas Infotech revolutionized our clinic operations. Their custom patient scheduling system cut wait times by 40% and our patient satisfaction scores have gone through the roof. Highly recommend their professional developers!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t-2",
    name: "Meera Deshmukh",
    designation: "Managing Trustee",
    company: "Vidyalaya International Group of Schools",
    review: "We requested a portal that is extremely simple for parents and comprehensive for teachers. Kollas Infotech delivered a masterpiece. The GST billing and student attendance modules run flawlessly every single day.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t-3",
    name: "Anand Kolluri",
    designation: "Co-Founder",
    company: "AuraSpaces Real Estate Developers",
    review: "As a fast-growing builder, visual appeal is everything. Our modern web platform built by Kollas Infotech on Next.js loads instantly and looks incredibly premium. Our digital marketing lead generation has tripled in just 3 months.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you build custom software or modify existing ready-made systems?",
    answer: "We do both! We develop custom ERP, CRM, and web/mobile apps completely from scratch tailored to your business, but we are also experts at integrating, migrating, and customizing existing platforms.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "How long does it take to deliver a premium responsive website?",
    answer: "A standard informational website takes 2-3 weeks, while a comprehensive corporate website or educational portal takes around 4-6 weeks, following our rigid agile milestone timeline.",
    category: "Development"
  },
  {
    id: "faq-3",
    question: "Do you provide hosting, domain mapping, and ongoing technical support?",
    answer: "Yes, absolutely! We handle the complete lifecycle. We help you choose hosting (AWS, Cloud, VPS), register domains, and offer dedicated monthly maintenance plans for updates, backups, and security monitoring.",
    category: "Support"
  },
  {
    id: "faq-4",
    question: "How does your digital marketing/SEO pricing work?",
    answer: "We offer highly affordable milestone-based packages. We can customize campaigns for Google Ads, Meta Ads, Local SEO, and WhatsApp marketing, focusing strictly on high-intent lead generation.",
    category: "Marketing"
  }
];

export const BLOGS_DATA: BlogPostItem[] = [
  {
    id: "blog-1",
    title: "How to Double Your Local Store Footfall Using Google Business Profile",
    category: "SEO & Local Marketing",
    excerpt: "Local SEO is a goldmine for Indian businesses. Discover how simple image updates, regular reviews, and optimized category structures can land your retail store or restaurant in Bengaluru on the top-3 local pack.",
    date: "June 24, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    author: "Kollas Marketing Team"
  },
  {
    id: "blog-2",
    title: "The Ultimate Shift to Jetpack Compose and Flutter in 2026 Mobile Development",
    category: "Mobile Apps",
    excerpt: "Why legacy Java and XML codebases are falling behind. We discuss the speed, developer efficiency, and visual fluidity of writing mobile apps with modern declarative declarative UI architectures.",
    date: "May 18, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
    author: "Raghav Kumar, Tech Lead"
  },
  {
    id: "blog-3",
    title: "5 Critical Features Every School ERP Software Must Have for Smooth Operations",
    category: "Custom Software",
    excerpt: "Managing attendance, parent announcements, fee collection under dynamic GST slabs, and secure exam logging doesn't have to be a mess. Explore the modern modular features driving smart schools in India.",
    date: "April 10, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80",
    author: "Prerna Kollas, Product Architect"
  }
];

export const CAREERS_DATA: JobOpening[] = [
  {
    id: "job-1",
    title: "Senior Full Stack React/Node Developer",
    department: "Engineering",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Santhosh Nagar, Hyderabad (Hybrid)",
    description: "We are seeking a senior full-stack professional who loves building flawless responsive systems, managing database schemas, and mentoring junior engineers.",
    requirements: [
      "Expertise in React, TypeScript, Node.js, and Express",
      "Familiarity with cloud infrastructures like AWS or Google Cloud",
      "Excellent communication and sprint milestone management skills",
      "Proven track record of shipping production-ready websites or platforms"
    ]
  },
  {
    id: "job-2",
    title: "Flutter Mobile Developer",
    department: "Mobile Engineering",
    experience: "2+ Years",
    type: "Full-Time",
    location: "Santhosh Nagar, Hyderabad (On-Site)",
    description: "Help us build beautiful, smooth, cross-platform Android & iOS apps with rich animated visuals, secure state storage, and dynamic API integrations.",
    requirements: [
      "Solid understanding of Flutter and Dart",
      "Familiarity with state management libraries like Provider, Bloc, or Riverpod",
      "Expertise integrating location maps, push notifications, and payment gateways",
      "Ability to write robust unit and integration checks"
    ]
  },
  {
    id: "job-3",
    title: "Digital Marketing Specialist",
    department: "Marketing",
    experience: "1.5+ Years",
    type: "Full-Time",
    location: "Santhosh Nagar, Hyderabad (On-Site)",
    description: "We are searching for a target-driven marketer who knows how to design lead-generation funnels on Meta and Google Ads, analyze keyword metrics, and optimize local SEO.",
    requirements: [
      "Hands-on experience setting up Meta Business Manager and Google Ads dashboard",
      "Deep understanding of SEO audit tools (SEMrush, Ahrefs, Search Console)",
      "Excellent copywriting, graphic design brief creation, and analytical skills",
      "Proven experience running high-conversion B2B or B2C acquisition loops"
    ]
  }
];
