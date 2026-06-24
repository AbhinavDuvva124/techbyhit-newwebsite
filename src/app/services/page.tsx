import Link from "next/link";
import {
  Search,
  Share2,
  TrendingUp,
  Code,
  FileText,
  Mail,
  Check,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { servicesData } from "@/data/constants";

export default function ServicesPage() {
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
      case "FileText":
        return <FileText className="w-5 h-5 text-[#C7F64F]" />;
      case "Mail":
        return <Mail className="w-5 h-5 text-[#C7F64F]" />;
      default:
        return <Search className="w-5 h-5 text-[#C7F64F]" />;
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[15%] right-0 w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 text-center mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-4 animate-pulse">
            <Sparkles className="w-3 h-3 text-[#C7F64F] animate-pulse" />
            <span>Premium Capabilities</span>
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white tracking-tight leading-none mb-6">
            Growth Systems Built to Scale
          </h1>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            We build revenue acquisition pipelines. Explore our specialized services covering organic search dominance, high-performance paid ads, conversion optimization, and fast headless web architectures.
          </p>
        </section>

        {/* Services Group: Core Channels */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-24">
          <div className="border-b border-white/5 pb-4 mb-10 text-left">
            <h2 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
              Primary Client Acquisition Channels
            </h2>
            <p className="text-brand-muted-gray text-[10px] md:text-xs mt-1">Our core digital marketing retainers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData.filter((s) => s.category === "core").map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between hover:border-[#C7F64F]/20 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center">
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-xs font-bold text-[#C7F64F] font-display uppercase tracking-wider">
                      {service.price}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white font-display tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <hr className="border-white/5 my-4" />

                  <h4 className="text-[9px] uppercase tracking-widest text-white font-bold mb-3">Core Deliverables</h4>
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-[#C7F64F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md group-hover:scale-[1.01]"
                >
                  Analyze Deliverables &amp; Framework
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Services Group: Secondary & Advanced Channels */}
        <section className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="border-b border-white/5 pb-4 mb-10 text-left">
            <h2 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
              Advanced Retention &amp; Automation Campaigns
            </h2>
            <p className="text-brand-muted-gray text-[10px] md:text-xs mt-1">Sustaining and scaling existing customer value</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData.filter((s) => s.category === "advanced").map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between hover:border-[#C7F64F]/20 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center">
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-xs font-bold text-[#C7F64F] font-display uppercase tracking-wider">
                      {service.price}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-display tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <hr className="border-white/5 my-4" />

                  <h4 className="text-[9px] uppercase tracking-widest text-white font-bold mb-3">Core Deliverables</h4>
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-[#C7F64F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="w-full text-center py-3.5 text-xs font-bold uppercase tracking-wider text-slate-200 border border-white/10 hover:border-[#C7F64F]/40 hover:text-white rounded-xl hover:bg-[#C7F64F]/10 transition-all"
                >
                  Request Strategy Scope
                </Link>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
