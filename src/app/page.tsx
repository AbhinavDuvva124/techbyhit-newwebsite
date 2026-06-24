import Link from "next/link";
import {
  Search,
  Share2,
  TrendingUp,
  Code,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Check,
  MessageSquare,
  HelpCircle,
  Briefcase,
  Layers,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import { servicesData, caseStudiesData } from "@/data/constants";

export default function Home() {
  // Map icons to services manually for safety
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Search":
        return <Search className="w-5 h-5 text-[#C7F64F]" />;
      case "Share2":
        return <Share2 className="w-5 h-5 text-[#C7F64F]" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-[#C7F64F]" />;
      case "Code":
        return <Code className="w-5 h-5 text-[#C7F64F]" />;
      default:
        return <Search className="w-5 h-5 text-[#C7F64F]" />;
    }
  };

  const whyPillars = [
    {
      title: "Strategy-First Execution",
      desc: "We don't launch blindly. We audit competitor funnels, discover hidden search terms, and map out paths before spending a single rupee.",
      icon: <Layers className="w-6 h-6 text-[#C7F64F]" />,
    },
    {
      title: "Real-Time Dashboard Transparency",
      desc: "Forget manual monthly copy-paste reports. You get live, dynamic GA4 + Looker Studio links tracking leads, sales, and ROAS 24/7.",
      icon: <ShieldCheck className="w-6 h-6 text-[#C7F64F]" />,
    },
    {
      title: "72-Hour Rapid Launch SLAs",
      desc: "Our agile technical workflow gets landing pages and ad campaign structures tested, built, and launched in under 3 days.",
      icon: <Clock className="w-6 h-6 text-[#C7F64F]" />,
    },
    {
      title: "Zero Long-Term Contract Lock-ins",
      desc: "We earn your partnership month-over-month. We offer flexible retainers and simple 30-day notice periods for peace of mind.",
      icon: <CheckCircle className="w-6 h-6 text-[#C7F64F]" />,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#0A0F1C]">
        {/* Hero Section */}
        <HeroSection />

        {/* Trusted By Banner (Mockup Style) */}
        <section className="py-12 bg-[#050811] border-y border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <p className="text-[10px] uppercase tracking-[0.25em] text-brand-muted-gray font-bold text-center mb-8">
              TRUSTED BY GROWING BRANDS
            </p>
            
            {/* Slider Row */}
            <div className="flex items-center justify-between gap-6">
              {/* Left Arrow */}
              <button className="w-8 h-8 rounded-lg border border-white/5 hover:border-white/15 bg-white/2 hover:bg-white/5 flex items-center justify-center text-brand-muted-gray hover:text-white transition-all cursor-pointer shrink-0">
                <span className="text-xs">&lt;</span>
              </button>

              {/* Logos Container */}
              <div className="flex-1 flex flex-wrap justify-between items-center gap-x-8 gap-y-6 md:gap-x-12 opacity-40 hover:opacity-75 transition-opacity px-4">
                {/* Swiggy */}
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.5 9c-.5-1.5-1.5-2.5-3-3.2-.2-.1-.4-.2-.6-.2-.2 0-.3-.1-.4-.3C14.7 4 13.5 2 11 2s-3.7 2-4.5 3.3c-.1.2-.2.3-.4.3-.2 0-.4.1-.6.2-1.5.7-2.5 1.7-3 3.2C2 10.5 2 13 4 14.5c.2.1.3.2.3.4s-.1.4-.2.6c-.7 1.5-2 3.3-2 5.5 0 2.5 2 4.5 4.5 4.5s4.5-2 4.5-4.5c0-1.8-.8-3.2-1.4-4.2l-.2-.3c-.2-.2-.3-.5-.3-.7 0-.3.1-.5.3-.7 1.5-1.5 2.5-3.5 2.5-5.6V9h2z" />
                  </svg>
                  <span className="text-sm font-extrabold text-white tracking-tight lowercase">swiggy</span>
                </div>

                {/* Unacademy */}
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded bg-white flex items-center justify-center text-[10px] font-black text-black">U</div>
                  <span className="text-xs font-semibold text-white tracking-wide">unacademy</span>
                </div>

                {/* Mamaearth */}
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-white tracking-tight lowercase">mamaearth</span>
                  <span className="text-[7px] text-[#BEF264] font-bold uppercase tracking-tighter leading-none mt-1">natural</span>
                </div>

                {/* Zomato */}
                <div className="flex items-center">
                  <span className="text-sm font-extrabold text-white tracking-tighter italic lowercase">zomato</span>
                </div>

                {/* Nykaa */}
                <div className="flex items-center">
                  <span className="text-sm font-serif font-black text-white tracking-wider uppercase">NYKAA</span>
                </div>

                {/* CRED */}
                <div className="flex items-center">
                  <span className="text-xs font-mono font-extrabold text-white tracking-[0.2em] uppercase">CRED</span>
                </div>

                {/* Lenskart */}
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-1">
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white" />
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white" />
                  </div>
                  <span className="text-xs font-bold text-white tracking-tight">lenskart</span>
                </div>
              </div>

              {/* Right Arrow */}
              <button className="w-8 h-8 rounded-lg border border-white/5 hover:border-white/15 bg-white/2 hover:bg-white/5 flex items-center justify-center text-brand-muted-gray hover:text-white transition-all cursor-pointer shrink-0">
                <span className="text-xs">&gt;</span>
              </button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-[#0A0F1C] relative overflow-hidden" id="services">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[150px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
                Core Capabilities
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight mt-4 mb-5">
                Our Growth Services
              </h2>
              <p className="text-brand-muted-gray text-xs md:text-sm">
                We engineer performance marketing and organic search solutions that validate leads, capture demand, and drive predictable sales.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {servicesData.filter((s) => s.category === "core").map((service) => (
                <div
                  key={service.id}
                  className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/5 flex flex-col justify-between group transition-all"
                >
                  <div>
                    {/* Top line */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-white/3 border border-white/5 flex items-center justify-center">
                        {getServiceIcon(service.icon)}
                      </div>
                      <span className="text-xs font-bold text-[#C7F64F] font-display">
                        {service.price}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white font-display tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <hr className="border-white/5 my-5" />

                    {/* Features checklist */}
                    <ul className="flex flex-col gap-2.5 mb-8">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <Check className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C7F64F] hover:text-white group-hover:gap-2.5 transition-all"
                  >
                    <span>Analyze Deliverables</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/10 hover:border-white/20 text-xs font-bold uppercase tracking-wider text-white bg-white/2 hover:bg-white/5 rounded-xl transition-all"
              >
                <span>View All Marketing Capabilities</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why TechbyHIT Section */}
        <section className="py-24 bg-[#101726] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col gap-6 text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20 self-start">
                  The HIT Advantage
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                  Why Leading Brands Partner With Us
                </h2>
                <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
                  Most agencies send generic template reports and hide behind vanity metrics like impressions and click-through rates. We align with your actual bottom-line growth, revenue margins, and acquisition efficiency.
                </p>
                <div className="mt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#060913] bg-[#C7F64F] rounded-xl hover:bg-[#C7F64F]/90 transition-all shadow-md"
                  >
                    <span>Read Our Philosophy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column (Pillars Grid) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {whyPillars.map((pillar, i) => (
                  <div
                    key={i}
                    className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <h3 className="text-base font-bold text-white font-display tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-brand-muted-gray text-[11px] md:text-xs leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Results/Metrics Strip */}
        <section className="py-16 bg-[#0A0F1C] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              <div className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#C7F64F] font-display tracking-tight mb-2">
                  +320%
                </p>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted-gray font-bold">
                  Organic Traffic Growth
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#3B82F6] font-display tracking-tight mb-2">
                  +187%
                </p>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted-gray font-bold">
                  Qualified Leads Generated
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#C7F64F] font-display tracking-tight mb-2">
                  -45%
                </p>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted-gray font-bold">
                  Lower Cost-Per-Acquisition
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#3B82F6] font-display tracking-tight mb-2">
                  4.2x
                </p>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted-gray font-bold">
                  Average Return On Ad Spend
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-24 bg-[#101726] relative overflow-hidden" id="portfolio">
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
                  Proof Architecture
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight mt-4">
                  Case Studies & Evidence
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C7F64F] hover:text-white shrink-0"
              >
                <span>Browse All Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {caseStudiesData.map((project) => (
                <div
                  key={project.id}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between hover:border-[#C7F64F]/20 transition-all group"
                >
                  <div className="p-6 md:p-8">
                    {/* Header */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-xs font-bold tracking-wide text-[#C7F64F] uppercase">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-semibold text-brand-muted-gray uppercase">
                        {project.industry}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-display tracking-tight mb-4 group-hover:text-[#C7F64F] transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-brand-muted-gray text-xs leading-relaxed mb-6 line-clamp-3">
                      {project.challenge}
                    </p>

                    {/* Stats pills */}
                    <div className="grid grid-cols-2 gap-3 mb-6 bg-[#0b1020]/45 p-4 rounded-xl border border-white/5">
                      {project.results.slice(0, 2).map((res, i) => (
                        <div key={i} className="text-center">
                          <p className="text-base font-extrabold text-[#C7F64F] font-display">
                            {res.value}
                          </p>
                          <p className="text-[9px] text-brand-muted-gray font-semibold uppercase tracking-wider">
                            {res.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 pb-6 md:px-8 md:pb-8">
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="w-full text-center py-3 text-[10px] font-bold uppercase tracking-wider text-slate-200 border border-white/10 hover:border-[#C7F64F]/40 hover:text-white rounded-xl hover:bg-[#C7F64F]/10 transition-all block"
                    >
                      Read Full Audit Data
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology / Process Section */}
        <section className="py-24 bg-[#0A0F1C] relative overflow-hidden" id="process">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
                Our Workflow
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white tracking-tight mt-4 mb-4">
                Proven 5-Step Growth Loop
              </h2>
              <p className="text-brand-muted-gray text-xs md:text-sm">
                How we systematically analyze, restructure, run, and scale campaigns for repeatable business returns.
              </p>
            </div>

            {/* Steps Timeline Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
              {/* Connector line for large screens */}
              <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-[1px] bg-white/5 z-0" />

              {[
                { step: "01", name: "Audit & Discover", desc: "Detailed technical code, ad-funnel, and page speed crawl." },
                { step: "02", name: "Map Strategy", desc: "Define keyword mapping and build conversion blueprints." },
                { step: "03", name: "Build Infrastructure", desc: "Develop responsive landing layouts and set CRM pixels." },
                { step: "04", name: "Deploy & Optimize", desc: "A/B test ad copy, negatives, bid strategies, and schema." },
                { step: "05", name: "Scale & Dominate", desc: "Push profitable ad sets and expand organic search clusters." }
              ].map((stepObj, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                  <div className="w-10 h-10 rounded-full bg-[#0A0F1C] border-2 border-white/5 group-hover:border-[#C7F64F] flex items-center justify-center text-xs font-bold font-display text-white transition-all mb-4">
                    {stepObj.step}
                  </div>
                  <h3 className="text-xs md:text-sm font-bold text-white font-display tracking-tight mb-2">
                    {stepObj.name}
                  </h3>
                  <p className="text-brand-muted-gray text-[10px] leading-relaxed max-w-[150px]">
                    {stepObj.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Niche/Industries We Help */}
        <section className="py-24 bg-[#101726] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
                Focused Verticals
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white tracking-tight mt-4 mb-4">
                Who We Scale Best
              </h2>
              <p className="text-brand-muted-gray text-xs md:text-sm">
                We design custom client acquisitions specifically optimized for these core industries.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "Direct-to-Consumer (D2C)", desc: "Scaling Shopify/WooCommerce store transactions & organic sales.", icon: "🛍️" },
                { title: "B2B & Enterprise SaaS", desc: "Securing quality booked demo calls & lowering search CPA.", icon: "⚙️" },
                { title: "Healthcare & Clinic Services", desc: "Capturing high-intent local patient appointments.", icon: "🏥" },
                { title: "Real Estate & Agencies", desc: "Sourcing verified property inquiries and bookings.", icon: "🏢" }
              ].map((industry, i) => (
                <div key={i} className="glass-panel rounded-2xl p-5 border border-white/5 flex flex-col gap-3 hover:border-[#C7F64F]/25 transition-all">
                  <span className="text-2xl">{industry.icon}</span>
                  <h3 className="font-bold text-white text-xs md:text-sm font-display mt-2">{industry.title}</h3>
                  <p className="text-brand-muted-gray text-[10px] md:text-xs leading-relaxed">{industry.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Slider */}
        <TestimonialsSection />

        {/* Pricing Preview Section */}
        <section className="py-24 bg-[#101726] relative overflow-hidden" id="pricing">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
                Clear Packages
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white tracking-tight mt-4 mb-4">
                Transparent Retention Retainers
              </h2>
              <p className="text-brand-muted-gray text-xs md:text-sm">
                No hidden costs. Simple packages built to qualify and scale your digital campaigns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted-gray font-semibold mb-2">Organic Search</p>
                  <h3 className="text-xl font-bold text-white font-display mb-4">SEO Retainer</h3>
                  <p className="text-3xl font-extrabold text-white font-display mb-6">₹15,000<span className="text-xs font-medium text-brand-muted-gray">/month</span></p>
                  <hr className="border-white/5 my-4" />
                  <ul className="flex flex-col gap-3 text-xs text-slate-300 mb-8">
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Full technical code audit</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> On-page title & schema mapping</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> 8+ high-intent SEO blogs/month</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Monthly ranking performance reports</li>
                  </ul>
                </div>
                <Link href="/contact" className="w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider text-slate-300 border border-white/10 hover:border-white/20 rounded-xl transition-all hover:bg-white/5">
                  Secure Retainer Setup
                </Link>
              </div>

              {/* Card 2 - Featured */}
              <div className="glass-panel rounded-3xl p-8 border-2 border-[#C7F64F]/35 bg-[#121A2C]/80 shadow-[0_0_25px_rgba(199,246,79,0.06)] flex flex-col justify-between relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#C7F64F] text-[9px] font-extrabold uppercase tracking-widest text-[#0A0F1C]">
                  Most Requested
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#C7F64F] font-semibold mb-2">Paid Acquisitions</p>
                  <h3 className="text-xl font-bold text-white font-display mb-4">Performance Ads</h3>
                  <p className="text-3xl font-extrabold text-white font-display mb-6">₹18,000<span className="text-xs font-medium text-brand-muted-gray">/month</span></p>
                  <hr className="border-white/5 my-4" />
                  <ul className="flex flex-col gap-3 text-xs text-slate-300 mb-8">
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Google Search & PMax management</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Meta ad creative layout drafts</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Conversion pixel & API audits</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Live Looker Studio KPI dashboard</li>
                  </ul>
                </div>
                <Link href="/contact" className="w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider text-[#060913] bg-[#C7F64F] hover:bg-[#C7F64F]/90 rounded-xl transition-all shadow-md">
                  Launch Ad Funnel
                </Link>
              </div>

              {/* Card 3 */}
              <div className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted-gray font-semibold mb-2">Bespoke Design</p>
                  <h3 className="text-xl font-bold text-white font-display mb-4">Web Design & Dev</h3>
                  <p className="text-3xl font-extrabold text-white font-display mb-6">₹25,000<span className="text-xs font-medium text-brand-muted-gray">/project</span></p>
                  <hr className="border-white/5 my-4" />
                  <ul className="flex flex-col gap-3 text-xs text-slate-300 mb-8">
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Figma mockups and revisions</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Modern Next.js responsive pages</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> Speed scores & SEO layout optimization</li>
                    <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> WhatsApp & analytics setup</li>
                  </ul>
                </div>
                <Link href="/contact" className="w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider text-slate-300 border border-white/10 hover:border-white/20 rounded-xl transition-all hover:bg-white/5">
                  Request Custom Scope
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <FAQSection />

        {/* Final CTA Section */}
        <section className="py-24 bg-[#0A0F1C] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C7F64F]/5 rounded-full blur-[130px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
            <div className="glass-panel rounded-3xl p-8 md:p-16 border border-white/5 text-center flex flex-col items-center gap-6 shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                Ready to Turn Marketing <br />
                Into a Growth Engine?
              </h2>
              <p className="text-brand-muted-gray text-xs md:text-sm max-w-xl">
                Claim your free, comprehensive digital strategy audit. We will locate structural drop-offs, list negative ad spend factors, and map out your organic keyword paths.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full justify-center">
                <Link
                  href="/free-audit"
                  className="inline-flex items-center justify-center gap-1.5 px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#060913] bg-[#C7F64F] hover:bg-[#C7F64F]/90 rounded-xl transition-all shadow-lg"
                >
                  <span>Book Free Growth Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/917719606181?text=Hi%20TechbyHIT%20Team"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white border border-white/10 hover:border-white/20 bg-green-600 hover:bg-green-600/90 rounded-xl transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Strategy Chat</span>
                </a>
              </div>

              <div className="flex flex-wrap justify-center gap-6 mt-4 text-[10px] text-brand-muted-gray font-semibold">
                <span className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-[#C7F64F]" />
                  No credit card required
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-[#C7F64F]" />
                  100% confidential audit
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-[#C7F64F]" />
                  Strategy delivered in 48 hours
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
