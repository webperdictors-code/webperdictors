export const CALENDLY_URL = "https://calendly.com/webperdictors/30min";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export interface TechLogo {
  name: string;
}

export const techStack: TechLogo[] = [
  { name: "Next.js" },
  { name: "React" },
  { name: "TypeScript" },
  { name: "Node.js" },
  { name: "Stripe" },
  { name: "OpenAI" },
  { name: "Supabase" },
  { name: "Tailwind CSS" },
];

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: "layers" | "wand" | "brain" | "gauge";
  features: string[];
  accent: string;
}

export const services: Service[] = [
  {
    id: "mvp",
    title: "Full-Stack SaaS MVP Development",
    description:
      "From idea to production-ready product. We design, build, and ship complete SaaS applications with auth, billing, and data infrastructure baked in.",
    icon: "layers",
    features: [
      "Auth, billing & multi-tenant architecture",
      "Postgres / Supabase data layer",
      "CI/CD & production deployment",
    ],
    accent: "violet",
  },
  {
    id: "prototyping",
    title: "Rapid Design-to-Code Prototyping",
    description:
      "Pixel-accurate, responsive interfaces built directly from Figma — animated, accessible, and ready to demo to investors in days, not weeks.",
    icon: "wand",
    features: [
      "Figma-to-production handoff",
      "Framer Motion micro-interactions",
      "Design system & component library",
    ],
    accent: "cyan",
  },
  {
    id: "ai",
    title: "AI / OpenAI Integration",
    description:
      "Embed LLM-powered features — copilots, chat, summarization, and agentic workflows — directly into your product with production-grade guardrails.",
    icon: "brain",
    features: [
      "RAG pipelines & vector search",
      "Streaming chat & agent tooling",
      "Prompt evaluation & cost controls",
    ],
    accent: "pink",
  },
  {
    id: "scale",
    title: "Scale & Architecture Optimization",
    description:
      "Already live? We audit, refactor, and re-architect your stack so it holds up under real traffic — performance, cost, and reliability included.",
    icon: "gauge",
    features: [
      "Performance & Core Web Vitals audits",
      "Infra cost optimization",
      "Zero-downtime migrations",
    ],
    accent: "amber",
  },
];

export interface CaseStudy {
  id: string;
  name: string;
  tagline: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  color: string;
  url?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "girl-par-golf",
    name: "Girl Par Golf",
    tagline:
      "A community and events platform helping women golfers find playing partners, discover golf events, and connect through shared golfer profiles — plus a vendor marketplace for approved event partners.",
    metric: "Events & Marketplace",
    metricLabel: "Community & booking workflows",
    tags: ["Bubble", "Events & Booking", "Vendor Marketplace"],
    color: "from-violet-500/30 to-cyan-500/10",
    url: "https://girlpargolfapp.com/",
  },
  {
    id: "the-wandering-delbino",
    name: "The Wandering Delbino",
    tagline:
      "A social matching app for travelers, connecting people based on shared flights, destinations and travel plans so they can meet like-minded people on the road.",
    metric: "Social Matching",
    metricLabel: "Flight & destination matching",
    tags: ["Bubble", "Matching Algorithms", "Travel Tech"],
    color: "from-cyan-500/30 to-pink-500/10",
    url: "https://thewanderingdelbino.bubbleapps.io",
  },
  {
    id: "steyel",
    name: "Steyel",
    tagline:
      "An AI-powered fashion discovery app that turns any outfit photo into a shoppable catalog — identifying clothing and accessories and surfacing where to buy them.",
    metric: "AI Image Recognition",
    metricLabel: "Photo-to-shop catalog pipeline",
    tags: ["Bubble", "AI Computer Vision", "E-Commerce"],
    color: "from-pink-500/30 to-amber-500/10",
    url: "https://steyel.com/",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Design",
    description:
      "We map your product vision, users, and success metrics, then translate it into wireframes and a clickable design system.",
  },
  {
    step: "02",
    title: "14-Day Sprint",
    description:
      "Our engineers build your MVP in focused, transparent sprints with daily progress updates — no black boxes, no surprises.",
  },
  {
    step: "03",
    title: "QA & Polish",
    description:
      "Cross-browser testing, performance tuning, and accessibility passes ensure your product feels production-grade from day one.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "We deploy, monitor, and hand over a clean codebase — then stick around to help you scale as real users show up.",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  oneTimePrice: string;
  retainerPrice: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter MVP",
    oneTimePrice: "$400",
    retainerPrice: "$200/mo",
    description: "For solo founders validating an idea fast.",
    features: [
      "1 core user flow, fully built",
      "Auth + database included",
      "Deployed to production",
      "14-day delivery",
    ],
  },
  {
    id: "full-saas",
    name: "Full SaaS Launch",
    oneTimePrice: "$600",
    retainerPrice: "$300/mo",
    description: "A complete, billable SaaS product ready for users.",
    features: [
      "Full multi-flow application",
      "Stripe billing & subscriptions",
      "Admin dashboard & analytics",
      "AI features on request",
      "30 days post-launch support",
    ],
    popular: true,
  },
  {
    id: "partner",
    name: "Dedicated Tech Partner",
    oneTimePrice: "$1,000",
    retainerPrice: "$400/mo",
    description: "An embedded team scaling your product long-term.",
    features: [
      "Dedicated senior engineering pod",
      "Architecture & scale reviews",
      "Weekly roadmap planning",
      "Priority 24h response SLA",
    ],
  },
];

export interface Testimonial {
  name: string;
  title: string;
  quote: string;
  rating: number;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Marcus Lindqvist",
    title: "Founder, Flowbase",
    quote:
      "They shipped our MVP in under two weeks and it was cleaner than what our last agency delivered in three months. Genuinely built like a product team, not a vendor.",
    rating: 5,
    initials: "ML",
  },
  {
    name: "Amara Osei",
    title: "CEO, PulseCRM",
    quote:
      "The communication alone was worth it — daily updates, no ambiguity. We had paying customers within a month of kickoff.",
    rating: 5,
    initials: "AO",
  },
  {
    name: "Daniel Cho",
    title: "Founder, ShipFast AI",
    quote:
      "I've worked with four agencies before this one. This is the first team that actually understood the difference between 'done' and 'launch-ready'.",
    rating: 5,
    initials: "DC",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "How do you work with founders in the USA, UK, and France across timezones?",
    answer:
      "We operate with an async-first development rhythm with dedicated daily overlap windows for US (EST/CST/PST) and European (GMT/CET) working hours. You receive daily video sprint recaps, real-time Slack/WhatsApp channels, private GitHub repository access, and weekly roadmap planning syncs.",
  },
  {
    question: "What types of products and tech stacks do you build?",
    answer:
      "We build complete SaaS platforms, MVPs, B2B tools, and AI-powered web applications. Our primary production stack is Next.js, React, TypeScript, Supabase, Stripe, and OpenAI. We also build fast, scalable no-code applications on Bubble.io for founders looking to validate ideas quickly.",
  },
  {
    question: "How does the 14-day MVP sprint work?",
    answer:
      "Days 1–3 focus on product discovery, system architecture, and clickable design systems. Days 4–11 cover core full-stack engineering, authentication, database schemas, and billing integration. Days 12–14 are reserved for QA testing, performance tuning, and live production deployment on Vercel or AWS.",
  },
  {
    question: "Where is Webperdictors located, and how are payments handled?",
    answer:
      "Webperdictors is an international digital product studio based in Sialkot, Pakistan, with clients across North America, the UK, France, and worldwide. All invoices are billed in USD or EUR through Stripe, credit cards, or international wire transfers with transparent, fixed-scope pricing.",
  },
  {
    question: "Can you integrate AI or LLMs into an existing application?",
    answer:
      "Yes. We integrate OpenAI, Claude, vector databases (RAG), and agentic workflows into existing React/Next.js and Bubble applications to power smart chatbots, copilot assistants, and automated business workflows.",
  },
  {
    question: "Do you provide maintenance and scaling support after launch?",
    answer:
      "Yes. We offer ongoing monthly retainers (starting at $200/mo) and dedicated tech partnership pods ($400/mo) for continuous feature iterations, bug resolution, infrastructure scaling, and product evolution as your customer base grows.",
  },
];

