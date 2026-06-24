import Link from "next/link";
import { Check, DollarSign, Clock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PricingPage() {
  const packageDetails = [
    {
      name: "SEO Retainer",
      price: "₹15,000",
      period: "/month",
      desc: "Ideal for D2C brands, local service clinics, and software companies wanting sustained organic Google ranking growth.",
      features: [
        "Full technical code & speed audits",
        "Keyword research & high-intent targeting",
        "On-page schema layout mapping",
        "8 rankable SEO blog articles per month",
        "Premium digital backlink profiling",
        "Live Looker Studio rank reports",
        "30-day notice flexible agreement"
      ],
      cta: "Secure Retainer Setup",
      featured: false
    },
    {
      name: "Performance Ads",
      price: "₹18,000",
      period: "/month",
      desc: "For businesses ready to acquire customers instantly via targeted Google Search, Shopping, and Facebook/Instagram ads.",
      features: [
        "Google Ads PMax & Search management",
        "Meta Ads creative testing & scaling",
        "Direct-response copywriting creation",
        "Tracking pixel & conversion API audits",
        "Competitor ad funnel analysis",
        "Weekly ad spend bid adjustments",
        "24/7 lead & ROAS Looker dashboards"
      ],
      cta: "Launch Ad Funnel",
      featured: true
    },
    {
      name: "Web Design & Dev",
      price: "₹25,000",
      period: "/project",
      desc: "Custom next-generation Next.js/React websites built for optimal loading speed and high conversion layouts.",
      features: [
        "Figma mockup design revisions",
        "Responsive React/Next.js pages",
        "Technical SEO & schema tags loaded",
        "WhatsApp floating integration set",
        "Fast server hosting setup",
        "Google Analytics 4 setup",
        "30 days post-launch support"
      ],
      cta: "Request Custom Scope",
      featured: false
    }
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[150px] pointer-events-none" />

        {/* Hero Area */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 text-center mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-4">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Structured Agreements</span>
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white tracking-tight leading-none mb-6">
            Transparent Pricing
          </h1>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            No long lock-ins. No hidden agency markup. Simple, value-driven retainers structured to deliver predictable, measurable digital returns.
          </p>
        </section>

        {/* Packages Cards Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packageDetails.map((pkg, idx) => (
              <div
                key={idx}
                className={`glass-panel rounded-3xl p-8 border flex flex-col justify-between relative ${
                  pkg.featured
                    ? "border-[#C7F64F]/35 bg-[#121A2C]/80 shadow-[0_0_25px_rgba(199,246,79,0.06)]"
                    : "border-white/5"
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#C7F64F] text-[9px] font-extrabold uppercase tracking-widest text-[#0A0F1C]">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white font-display mb-3">{pkg.name}</h3>
                  <p className="text-3xl font-extrabold text-white font-display mb-4">
                    {pkg.price}
                    <span className="text-xs font-medium text-brand-muted-gray">{pkg.period}</span>
                  </p>
                  <p className="text-brand-muted-gray text-xs leading-relaxed mb-6">
                    {pkg.desc}
                  </p>

                  <hr className="border-white/5 my-5" />

                  <h4 className="text-[10px] uppercase tracking-widest text-white font-bold mb-4">Campaign Scope</h4>
                  <ul className="flex flex-col gap-3 text-xs text-slate-300 mb-8">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex gap-2.5">
                        <Check className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md ${
                    pkg.featured
                      ? "bg-[#C7F64F] text-[#0A0F1C] hover:bg-[#D9FF72]"
                      : "text-slate-300 border border-white/10 hover:border-[#C7F64F]/40 hover:text-white rounded-xl hover:bg-[#C7F64F]/10"
                  }`}
                >
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Retention Standards */}
        <section className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="glass-panel rounded-3xl p-8 border border-white/5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C7F64F] mb-6 font-display text-center">
              All Agreements Include
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Clock className="w-6 h-6 text-[#C7F64F]" />
                <h4 className="font-bold text-white text-xs uppercase tracking-wider font-display">72-Hour Execution</h4>
                <p className="text-[10px] text-brand-muted-gray leading-relaxed max-w-[180px]">
                  All site code tweaks and ad campaigns launch within 3 days.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#C7F64F]" />
                <h4 className="font-bold text-white text-xs uppercase tracking-wider font-display">Looker Dashboards</h4>
                <p className="text-[10px] text-brand-muted-gray leading-relaxed max-w-[180px]">
                  Live URL tracking leads, ROI, and keyword rankings 24/7.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Check className="w-6 h-6 text-[#C7F64F]" />
                <h4 className="font-bold text-white text-xs uppercase tracking-wider font-display">Contract Flex</h4>
                <p className="text-[10px] text-brand-muted-gray leading-relaxed max-w-[180px]">
                  Simple 30-day notice retainers. Cancel or upgrade anytime.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
