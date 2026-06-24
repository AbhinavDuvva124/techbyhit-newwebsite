export interface Service {
  id: string;
  title: string;
  slug: string;
  category: "core" | "advanced" | "analytics";
  description: string;
  icon: string;
  price: string;
  features: string[];
  detailedDescription?: string;
  whoItIsFor?: string[];
  processSteps?: string[];
  expectedOutcomes?: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  businessModel: string;
  startingStats: string;
  category: string;
  challenge: string;
  strategy: string;
  execution: string[];
  deliverables: string[];
  results: {
    label: string;
    value: string;
    sublabel: string;
  }[];
  finalBusinessResult: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  outcome: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const servicesData: Service[] = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    slug: "seo",
    category: "core",
    description: "Tailored organic search strategies designed to claim top Google rankings, attract qualified leads, and establish long-term digital authority.",
    icon: "Search",
    price: "From ₹15,000/month",
    features: [
      "Technical SEO & Core Web Vitals audit",
      "Keyword mapping & high-intent targeting",
      "Premium link-building & PR outreach",
      "E-commerce & Local SEO optimization"
    ],
    whoItIsFor: [
      "D2C brands seeking non-paid revenue growth",
      "SaaS / B2B firms looking to lower customer acquisition cost",
      "Local service businesses aiming to dominate local map packs"
    ],
    processSteps: [
      "Comprehensive site crawl & competitive mapping",
      "On-page schema layout & content optimization",
      "High-authority backlink profiling",
      "Monthly transparency report & keyword ranking updates"
    ],
    expectedOutcomes: [
      "Double organic search visibility within 6 months",
      "Drastic reduction in Google Ads dependence",
      "Sustained flow of pre-qualified organic leads"
    ]
  },
  {
    id: "smm",
    title: "Social Media Marketing",
    slug: "social-media",
    category: "core",
    description: "Creative storytelling mixed with aggressive growth strategies to cultivate an active, loyal community and convert engagements into revenue.",
    icon: "Share2",
    price: "From ₹12,000/month",
    features: [
      "Multi-platform content design & scheduling",
      "Short-form video creation (Reels & Shorts)",
      "Community interaction & brand management",
      "Influencer partnership alignment"
    ],
    whoItIsFor: [
      "Consumer goods & lifestyle companies",
      "Brands wanting to build organic viral loops",
      "Healthcare clinics & service providers seeking trust"
    ],
    processSteps: [
      "Content strategy & visual asset development",
      "Consistent daily publishing & community management",
      "Interactive stories & video campaign coordination",
      "Audience demographic & growth analysis"
    ],
    expectedOutcomes: [
      "5x boost in overall social engagement metrics",
      "Rapid organic community size expansion",
      "Clear channel attribution for referral sales"
    ]
  },
  {
    id: "ppc",
    title: "Pay-Per-Click & Paid Ads",
    slug: "ppc",
    category: "core",
    description: "High-precision media buying across Google Search, Shopping, and Meta Ads to capture high-intent buyers and deliver rapid, profitable scale.",
    icon: "TrendingUp",
    price: "From ₹8,000/month",
    features: [
      "Google Search & Performance Max management",
      "Meta Ads creative testing & scaling",
      "Advanced custom audience lookalike builds",
      "Retargeting funnel setup & execution"
    ],
    whoItIsFor: [
      "E-commerce stores ready to scale monthly sales",
      "B2B startups requiring immediate lead pipelines",
      "Real estate & service brands needing high-value bookings"
    ],
    processSteps: [
      "Conversion tracking & tracking pixel audit",
      "Creative layout design & copywriting testing",
      "Daily bid management & placement bidding optimization",
      "Monthly performance calls & direct budget reviews"
    ],
    expectedOutcomes: [
      "4x average ROAS on cold ad spend",
      "35% to 50% drop in cost per acquisition (CPA)",
      "Highly predictable and scalable sales funnel"
    ]
  },
  {
    id: "web",
    title: "Web Design & Development",
    slug: "web-development",
    category: "core",
    description: "Premium, lightning-fast Next.js websites built with premium UI/UX conventions, high conversion layout psychology, and optimal page-speed metrics.",
    icon: "Code",
    price: "From ₹25,000/project",
    features: [
      "Bespoke UI/UX design (Figma mockup stage first)",
      "Next.js or React modern frontend coding",
      "Conversion Rate Optimized (CRO) layouts",
      "Mobile-first, SEO-ready code structure"
    ],
    whoItIsFor: [
      "Businesses saddled with slow, template-feeling sites",
      "Service providers launching new high-ticket offers",
      "E-commerce shops needing custom head-less architectures"
    ],
    processSteps: [
      "Wireframing & interactive Figma design mockups",
      "Responsive frontend coding with clean typography",
      "Core Web Vitals validation & mobile compatibility checks",
      "Seamless CMS or static system deployment"
    ],
    expectedOutcomes: [
      "Under 1.5-second load times on mobile viewports",
      "Immediate jump in user session duration and pages viewed",
      "Significant increase in conversion-form completion rates"
    ]
  },
  {
    id: "content",
    title: "Content Marketing",
    slug: "content-marketing",
    category: "advanced",
    description: "Authority-driven content strategy focusing on rankable blog clusters, downloadables, and resources that turn readers into brand advocates.",
    icon: "FileText",
    price: "From ₹10,000/month",
    features: [
      "Topical cluster map development",
      "Expert copywriting & copy-editing",
      "Visual layouts & infographic design",
      "Content distribution & syndication"
    ]
  },
  {
    id: "email",
    title: "Email Marketing & Automation",
    slug: "email-marketing",
    category: "advanced",
    description: "Automated behavior-triggered email campaigns and lead nurture flows that monetize existing databases and drive repeat client purchases.",
    icon: "Mail",
    price: "From ₹8,000/month",
    features: [
      "Welcome, cart abandonment & checkout flows",
      "Subscriber list segmentation & scrubbing",
      "Custom responsive HTML email layout design",
      "A/B split testing for subject lines & copy"
    ]
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: "project1",
    slug: "ecommerce-seo-transformation",
    title: "E-Commerce SEO Transformation",
    client: "EcomRetail Solutions",
    industry: "D2C Apparel & Lifestyle",
    businessModel: "E-Commerce / Direct-to-Consumer",
    startingStats: "5k monthly organic visits | high dependency on Meta ads",
    category: "SEO & Content",
    challenge: "EcomRetail relied entirely on Facebook Ads to acquire customers, leaving them vulnerable to rising CPCs. They had low search authority and structural website layout issues that caused users to bounce before purchasing.",
    strategy: "We redesigned the technical site layout for speed, mapped out high-intent transactional keywords, and structured a hub-and-spoke content silo around sustainable fashion. Concurrently, we launched a high-authority digital PR campaign.",
    execution: [
      "Optimized site architecture and improved core mobile speed from 42 to 92 on PageSpeed Insights",
      "Created 35 comprehensive, rankable category and product landing guides",
      "Acquired 40+ high-DA guest mentions and media backlinks",
      "Restructured on-page schema configurations to show product ratings directly in Google search result cards"
    ],
    deliverables: [
      "Technical SEO Auditing & Repair",
      "On-page schema layout configuration",
      "Content clusters targeting transactional keywords",
      "Premium digital PR backlink generation"
    ],
    results: [
      { label: "Organic Traffic Growth", value: "+320%", sublabel: "In 6 Months" },
      { label: "Lead / Sales Growth", value: "+187%", sublabel: "From Organic Search" },
      { label: "CAC Reduction", value: "38%", sublabel: "Lower blended acquisition cost" }
    ],
    finalBusinessResult: "EcomRetail grew its monthly non-paid revenue from ₹1.2L to ₹5.6L, achieving a sustainable blended ROAS of 4.8x and insulating the brand from paid ad fluctuations."
  },
  {
    id: "project2",
    slug: "b2b-lead-generation",
    title: "High-Ticket B2B Lead Generation",
    client: "TechSaaS Inc.",
    industry: "Enterprise Software / SaaS",
    businessModel: "B2B SaaS / Annual Contracts",
    startingStats: "₹3,500 CAC | long sales cycles | high ad fatigue",
    category: "PPC Advertising",
    challenge: "TechSaaS had high ad costs and low-quality leads, with sales reps wasting hours on unqualified bookings. Their Google Search setup captured generic search queries instead of high-value buyer intent terms.",
    strategy: "We completely restructured their Google Ads account. We implemented strict negative keyword lists, swapped out generic homepages for high-converting landing pages, and set up CRM conversion exports to train Google's bidding algorithm.",
    execution: [
      "Restructured Google Ads PMax and Search campaigns with exact match and negative keywords",
      "Designed and developed 4 conversion-optimized landing pages using tailwind CSS",
      "Integrated HubSpot CRM tracking to trigger smart bidding on qualified opportunities only",
      "Wrote new direct-response ad copy emphasizing actual business metrics and security compliance"
    ],
    deliverables: [
      "PPC Account Restructuring & Bidding Strategy",
      "Direct-Response Copywriting",
      "High-Converting Landing Pages",
      "Full CRM-to-Ad attribution pipeline"
    ],
    results: [
      { label: "Lower Cost Per Acquisition", value: "-45%", sublabel: "CPA decrease" },
      { label: "Sales Qualified Leads", value: "+225%", sublabel: "SQL growth" },
      { label: "Pipeline Created", value: "₹42L", sublabel: "New pipeline value" }
    ],
    finalBusinessResult: "TechSaaS achieved a predictable client acquisition pipeline, reducing their cost-per-booking from ₹3,500 to ₹1,925 while tripling the velocity of closed enterprise deals."
  },
  {
    id: "project3",
    slug: "social-media-scale",
    title: "Brand Engagement Scaling",
    client: "FashionHub India",
    industry: "E-Commerce / Fashion Retailing",
    businessModel: "D2C Brand",
    startingStats: "Low brand engagement | inactive feed | 12k follower base",
    category: "Social Media",
    challenge: "FashionHub had a stagnant social following and low organic reach. Their posts were static catalog photos that failed to tell a story or drive direct store clicks.",
    strategy: "We designed a video-first lifestyle strategy. We focused on highly shareable vertical content, styling challenges, and micro-influencer outreach to show the products in real-world scenarios.",
    execution: [
      "Produced and published 24 custom reels/vertical videos per month",
      "Coordinated gifted campaigns with 15 fashion micro-influencers",
      "Implemented comment-to-DM automation to send instant purchase links to users",
      "Monitored hourly community sentiment and active buyer engagement"
    ],
    deliverables: [
      "Vertical video scripting & post-production",
      "Micro-influencer coordination",
      "Comment-to-DM chatbot setup",
      "Community management & visual styling guidelines"
    ],
    results: [
      { label: "Social Engagement Uplift", value: "+500%", sublabel: "Interaction growth" },
      { label: "Follower Base Expansion", value: "+300%", sublabel: "Organic gain" },
      { label: "DM Lead Conversion", value: "24%", sublabel: "Conversation-to-sale rate" }
    ],
    finalBusinessResult: "FashionHub's social media channels became a direct revenue driver, generating over 1,200 organic store checkouts per month through DM-link automations alone."
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    quote: "Working with TechbyHIT transformed our online presence. Their SEO strategy increased our organic traffic by 320% in just 6 months. The team is professional, responsive, and truly cares about our success.",
    author: "Rajesh Kumar",
    role: "CEO",
    company: "EcomRetail Solutions",
    rating: 5,
    outcome: "+320% Organic Traffic Growth"
  },
  {
    id: "2",
    quote: "The PPC campaigns managed by TechbyHIT delivered exceptional ROI. They reduced our cost per lead by 45% while increasing conversion rates. Their data-driven approach and regular reporting gave us complete transparency.",
    author: "Priya Sharma",
    role: "Marketing Director",
    company: "TechSaaS Inc.",
    rating: 5,
    outcome: "45% Reduction in CPA"
  },
  {
    id: "3",
    quote: "Their social media team completely revamped our strategy. We've seen a 500% increase in engagement and significant growth in qualified leads. The creative content and comment-to-DM automations are outstanding.",
    author: "Amit Patel",
    role: "Founder",
    company: "FashionHub India",
    rating: 5,
    outcome: "+500% Social Engagement"
  }
];

export const faqData: FAQItem[] = [
  {
    id: "faq1",
    question: "How long does it take to see results from SEO campaigns?",
    answer: "While technical fixes can provide indexing improvements within weeks, standard organic authority growth generally takes 3 to 6 months of consistent content execution, on-page optimization, and high-quality backlink acquisition to show meaningful search ranking and organic lead increases."
  },
  {
    id: "faq2",
    question: "Is ad budget included in the PPC management pricing?",
    answer: "No, our PPC management fee covers our strategy, copywriting, landing page development, tracking setups, and daily campaign optimizations. Ad spend budgets are paid directly by you to the advertising platforms (Google Ads, Meta Ads, etc.)."
  },
  {
    id: "faq3",
    question: "Do you design websites that are fully optimized for search engines?",
    answer: "Yes, every website we build is optimized for technical SEO out of the box. This includes lightning-fast loading speeds, proper schema markup structure, semantic HTML5 tags, mobile responsiveness, and SEO-friendly URL hierarchies."
  },
  {
    id: "faq4",
    question: "How do you report campaign performance and business results?",
    answer: "We believe in complete transparency. We set up weekly automated reporting dashboards in Looker Studio/GA4 and hold monthly strategy calls to review business KPIs (sales, leads, CAC, ROAS) rather than just traffic metrics."
  },
  {
    id: "faq5",
    question: "Do you lock clients into long-term monthly contracts?",
    answer: "We prefer earning our clients' business month-over-month. Most of our retainers operate on flexible 30-day notice cycles, although we recommend a 3-month commitment for SEO to allow campaigns to mature and show real ROI."
  }
];
