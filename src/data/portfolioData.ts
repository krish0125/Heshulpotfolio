import { SkillItem, ServiceItem, ProjectItem, ProcessStep, TestimonialItem, TimelineItem } from '../types';

export const DEVELOPER_INFO = {
  name: "Heshul Patel",
  title: "Full Stack Web Developer & Digital Growth Partner",
  experience: "2+ Years Professional Experience",
  phone: "+91 9913201688",
  email: "heshul279@gmail.com",
  location: "India (Serving Global Clients)",
  tagline: "Building High-Converting 3D Web Experiences, High-Performance Web Applications & Scalable Digital Growth Systems.",
  bio: "I am a passionate Full Stack Developer and Digital Growth Partner with over 2 years of professional experience turning ambitious brand visions into high-performance digital realities. Mastering the intersection of creative design, web development (WordPress, Shopify, PHP, Laravel, React), and Technical SEO, I help businesses scale rapidly with Hollywood-quality digital experiences.",
  stats: [
    { label: "Years Experience", value: "2+", suffix: "Years" },
    { label: "Projects Completed", value: "35+", suffix: "Delivered" },
    { label: "Client Satisfaction", value: "100%", suffix: "Rating" },
    { label: "Avg Lighthouse Score", value: "98+", suffix: "Speed" },
  ]
};

export const SKILLS_DATA: SkillItem[] = [
  { name: "React.js", category: "frontend", icon: "atom", color: "#00E5FF", level: 95, description: "Modern SPA, Hooks, State Management, R3F" },
  { name: "WordPress", category: "cms", icon: "wordpress", color: "#21759B", level: 95, description: "Custom Themes, WooCommerce, Elementor, PHP Hooks" },
  { name: "Shopify", category: "cms", icon: "shopping-bag", color: "#96BF48", level: 90, description: "Liquid Themes, App Integration, Headless Storefronts" },
  { name: "Laravel", category: "backend", icon: "layers", color: "#FF2D20", level: 88, description: "MVC Architecture, RESTful APIs, Blade, Eloquent ORM" },
  { name: "PHP", category: "backend", icon: "code", color: "#777BB4", level: 92, description: "OOP PHP, Custom Plugins, Server Administration" },
  { name: "JavaScript", category: "frontend", icon: "cpu", color: "#F7DF1E", level: 94, description: "ES6+, Async/Await, Canvas, WebGL Basics" },
  { name: "Tailwind CSS", category: "frontend", icon: "palette", color: "#38BDF8", level: 96, description: "Utility-first design, Glassmorphism, Micro-animations" },
  { name: "HTML & CSS", category: "frontend", icon: "layout", color: "#E34F26", level: 98, description: "Semantic Web, Accessibility, Grid & Flexbox" },
  { name: "Git & GitHub", category: "tools", icon: "git-branch", color: "#F05032", level: 90, description: "Version Control, CI/CD Workflows, Code Review" },
  { name: "Technical SEO", category: "growth", icon: "search", color: "#00FFB2", level: 95, description: "Core Web Vitals, Schema.org, Indexing, Site Architecture" },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Custom Website Development",
    category: "Development",
    description: "Tailor-made, pixel-perfect web applications engineered for speed, security, and exceptional conversion rates.",
    features: ["React.js & Next.js SPAs", "Clean Modular Architecture", "Responsive Glassmorphic UI", "API & Webhook Integrations"],
    iconName: "Code2",
    gradient: "from-[#00E5FF] to-[#0099FF]"
  },
  {
    id: "wordpress-dev",
    title: "WordPress & WooCommerce",
    category: "Development",
    description: "Custom WordPress theme and plugin development tailored to enterprise branding and lightning-fast loading speeds.",
    features: ["Custom Theme Engineering", "WooCommerce Customization", "Security Hardening", "Speed Optimization"],
    iconName: "Globe",
    gradient: "from-[#21759B] to-[#00E5FF]"
  },
  {
    id: "shopify-dev",
    title: "Shopify E-Commerce",
    category: "Development",
    description: "High-converting online stores built on Shopify Liquid or Headless React architectures designed to maximize ROAS.",
    features: ["Liquid Customization", "Checkout Optimization", "App Suite Integration", "Payment Gateway Setup"],
    iconName: "ShoppingBag",
    gradient: "from-[#96BF48] to-[#00FFB2]"
  },
  {
    id: "laravel-php",
    title: "Laravel & PHP Backend",
    category: "Development",
    description: "Robust back-end systems, RESTful APIs, customer portals, and enterprise web solutions using Laravel and PHP.",
    features: ["Scalable Database Design", "REST API Development", "Admin Dashboards", "Role-based Security"],
    iconName: "Server",
    gradient: "from-[#FF2D20] to-[#7C3AED]"
  },
  {
    id: "seo-growth",
    title: "Complete Technical & Local SEO",
    category: "SEO & Growth",
    description: "Dominate Google search results with comprehensive Technical, On-Page, Off-Page, and Local Google Business Profile optimization.",
    features: ["Core Web Vitals Boost", "Schema Markup & JSON-LD", "Local GBP Optimization", "Google Search Console Strategy"],
    iconName: "TrendingUp",
    gradient: "from-[#00FFB2] to-[#00E5FF]"
  },
  {
    id: "social-creative",
    title: "Creative Design & Social Growth",
    category: "Design & Creative",
    description: "High-impact visual branding, Photoshop assets, Canva templates, and viral Reels editing via CapCut to scale brand authority.",
    features: ["Brand Identity Design", "Viral Short-Form Reels", "Social Media Graphics", "Growth Strategy Consulting"],
    iconName: "Sparkles",
    gradient: "from-[#7C3AED] to-[#FF007A]"
  }
];

export const ALL_SERVICES_LIST = [
  "Custom Website Development", "WordPress Development", "Shopify Development",
  "Laravel Development", "PHP Development", "React Development",
  "Ecommerce Development", "Landing Page Development", "Website Redesign",
  "Website Maintenance", "Website Speed Optimization", "SEO (Technical, Local, On/Off Page)",
  "Google Business Profile Optimization", "Google Analytics Setup", "Google Search Console Setup",
  "Social Media Marketing", "Brand Identity", "Creative Design",
  "Graphic Design", "Reels Editing", "Content Creation", "Digital Growth Strategy"
];

export const CREATIVE_TOOLS = [
  { name: "Photoshop", type: "Design & Photo", color: "#31A8FF", description: "Advanced retouching, thumbnail design & visual composition" },
  { name: "Canva", type: "Marketing & Assets", color: "#00C4CC", description: "Rapid social media kits, pitch decks & brand assets" },
  { name: "CapCut", type: "Video & Reels", color: "#FF007A", description: "Dynamic vertical video editing, transitions & motion graphics" },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "nexus-ecom",
    title: "Aura Luxury - Custom Shopify & React Store",
    category: "Shopify / React",
    description: "A luxury lifestyle e-commerce platform built with custom Liquid sections, instant search, and 99/100 mobile speed score.",
    fullDetails: "Architected a custom Shopify experience featuring glassmorphic product cards, interactive 360-degree preview modals, real-time stock sync, and localized multi-currency checkout.",
    technologies: ["Shopify Liquid", "React", "Tailwind CSS", "GraphQL API", "Core Web Vitals"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://example.com/aura",
    githubUrl: "https://github.com/heshulpatel",
    metrics: "+140% Conversion Rate | 0.8s Load Time",
    featured: true
  },
  {
    id: "horizon-saas",
    title: "Velocity - Laravel Enterprise Portal",
    category: "Laravel / PHP",
    description: "Full-stack SaaS dashboard with real-time telemetry analytics, role-based user management, and automated PDF reporting.",
    fullDetails: "Engineered a high-concurrency Laravel 10 backend supporting multi-tenant databases, Stripe subscriptions, and WebSocket-driven live data streams.",
    technologies: ["Laravel", "PHP 8.2", "MySQL", "Tailwind CSS", "Chart.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://example.com/velocity",
    githubUrl: "https://github.com/heshulpatel",
    metrics: "10,000+ Active Users | 99.99% Uptime",
    featured: true
  },
  {
    id: "hyperion-wp",
    title: "Chronos - Corporate WordPress Portal",
    category: "WordPress / PHP",
    description: "Bespoke corporate WordPress theme built from scratch without bloated plugins, achieving instant loading times.",
    fullDetails: "Developed a lightweight custom PHP theme with custom ACF fields, dynamic Gutenberg blocks, automated schema injection, and WPML multi-language support.",
    technologies: ["WordPress", "PHP", "Tailwind CSS", "ACF Pro", "Schema.org"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://example.com/chronos",
    githubUrl: "https://github.com/heshulpatel",
    metrics: "#1 Rank for Target Keywords",
    featured: true
  },
  {
    id: "growth-hub",
    title: "PulseGrowth - React Digital Growth Hub",
    category: "React / SEO",
    description: "Interactive analytics and digital marketing command dashboard integrated with Google Search Console & Analytics APIs.",
    fullDetails: "Created a modern React TypeScript application featuring dynamic data visualizations, automated SEO audit tools, and social growth tracking widgets.",
    technologies: ["React.js", "TypeScript", "Framer Motion", "Google APIs", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    liveUrl: "https://example.com/pulsegrowth",
    githubUrl: "https://github.com/heshulpatel",
    metrics: "3.5x Traffic Surge in 90 Days",
    featured: true
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: "2024 (Early)",
    title: "Professional Engineering Foundation",
    subtitle: "Mastering HTML, CSS, JavaScript & WordPress Development",
    description: "Began crafting custom responsive websites and custom WordPress themes, establishing high coding standards and client satisfaction.",
    skillsAcquired: ["WordPress", "PHP Basics", "Responsive Design", "Client Management"],
    status: "completed"
  },
  {
    year: "2024 (Mid)",
    title: "E-Commerce & Full Stack Expansion",
    subtitle: "Shopify Liquid & PHP / Laravel Mastery",
    description: "Expanded service offerings to include custom Shopify stores, Liquid programming, and robust Laravel web application backends.",
    skillsAcquired: ["Shopify Liquid", "Laravel 10", "REST APIs", "Database Optimization"],
    status: "completed"
  },
  {
    year: "2025",
    title: "Modern React & Technical SEO Integration",
    subtitle: "React.js, GSAP & Core Web Vitals Mastery",
    description: "Incorporated modern SPA architectures with React.js, advanced micro-animations, and comprehensive Technical SEO to maximize search visibility.",
    skillsAcquired: ["React.js", "TypeScript", "Technical SEO", "Google Search Console"],
    status: "completed"
  },
  {
    year: "2026 - Present",
    title: "Digital Growth Partner & 3D Web Pioneer",
    subtitle: "Complete Full-Stack & Creative Growth Solutions",
    description: "Delivering end-to-end digital growth partnerships combining custom high-performance web development, 3D interactive experiences, and revenue-driven growth strategies.",
    skillsAcquired: ["Digital Growth Strategy", "3D Web Engineering", "CapCut / Creative Design", "Omnichannel Growth"],
    status: "active"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  { step: 1, title: "Discovery", subtitle: "Goal & Vision Alignment", description: "Deep dive into your business objectives, target audience, and brand positioning.", icon: "Compass" },
  { step: 2, title: "Research", subtitle: "Market & Competitor Analysis", description: "Analyzing top industry players, keyword opportunities, and technical benchmarks.", icon: "Search" },
  { step: 3, title: "Planning", subtitle: "Architecture & Blueprint", description: "Mapping site structure, tech stack, database schemas, and SEO hierarchy.", icon: "Map" },
  { step: 4, title: "UI/UX Design", subtitle: "Cinematic Visuals", description: "Creating high-fidelity glassmorphic wireframes, color systems, and modern layouts.", icon: "Figma" },
  { step: 5, title: "Development", subtitle: "Clean Code Execution", description: "Writing modular, scalable React, Laravel, WordPress, or Shopify code.", icon: "Code" },
  { step: 6, title: "SEO Integration", subtitle: "Schema & Search Engine Setup", description: "Injecting Schema.org JSON-LD, optimizing meta tags, and configuring Search Console.", icon: "TrendingUp" },
  { step: 7, title: "Optimization", subtitle: "Speed & Performance Tuning", description: "Minifying assets, optimizing images, and ensuring 95+ Core Web Vitals scores.", icon: "Zap" },
  { step: 8, title: "Testing", subtitle: "Cross-Device QA", description: "Testing responsiveness, browser compatibility, security, and form handlers.", icon: "CheckCircle" },
  { step: 9, title: "Launch", subtitle: "Deployment & Vercel/Server Setup", description: "Seamless domain mapping, SSL certificate configuration, and live launch.", icon: "Rocket" },
  { step: 10, title: "Support", subtitle: "Maintenance & Growth Analytics", description: "Ongoing maintenance, speed checks, Google Analytics monitoring, and scale.", icon: "ShieldCheck" }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "1",
    name: "Alexander Wright",
    role: "Founder & CEO",
    company: "Apex Digital USA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    content: "Heshul completely transformed our online presence. His combination of React skills, custom Shopify development, and Technical SEO delivered a 140% boost in our monthly revenue. Hands down one of the best developers we've hired!"
  },
  {
    id: "2",
    name: "Elena Rostova",
    role: "Marketing Director",
    company: "Vanguard Global UK",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    content: "Working with Heshul feels like having a dedicated CTO and Growth Partner in one. Our custom WordPress portal loads in under 1 second, and we ranked #1 on Google for our key search terms within 60 days."
  },
  {
    id: "3",
    name: "David Chen",
    role: "Product Lead",
    company: "SaaSify Technologies",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    content: "The Laravel web app Heshul built for us is bulletproof. Pristine architecture, stunning UI animations, and seamless database performance under high user load. Highly recommended!"
  }
];
