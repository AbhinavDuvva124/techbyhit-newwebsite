import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck, ChevronRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { servicesData } from "@/data/constants";

// Generate static params for safety during static optimization
export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Area */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-20 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-[#C7F64F] animate-pulse" />
                <span>Specialized Service Blueprint</span>
              </span>
              <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed max-w-xl">
                {service.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md"
                >
                  <span>Book Strategy Intake</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-xs font-bold text-[#C7F64F] font-display bg-white/2 border border-white/5 px-4 py-2.5 rounded-xl">
                  {service.price}
                </span>
              </div>
            </div>

            {/* Right Card: Who it is for */}
            <div className="lg:col-span-5 relative">
              <div className="glass-panel rounded-3xl p-8 border border-white/5 shadow-2xl">
                <h3 className="text-base font-bold font-display text-white mb-6 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#C7F64F]" />
                  <span>Ideal Partner Profile</span>
                </h3>
                <ul className="flex flex-col gap-4">
                  {service.whoItIsFor?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C7F64F] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  )) || (
                    <li className="text-xs text-brand-muted-gray leading-relaxed">
                      Startups and scaling companies seeking expert execution, transparent reporting, and structured deliverables.
                    </li>
                  )}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* Deliverables checklist */}
        <section className="bg-[#101726]/40 border-y border-white/5 py-20 mb-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight mb-4">
                What is Included
              </h2>
              <p className="text-brand-muted-gray text-[10px] md:text-xs uppercase tracking-wider font-semibold">
                Transparent campaign execution components
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {service.features.map((feature, i) => (
                <div key={i} className="glass-panel rounded-2xl p-6 border border-white/5 flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#C7F64F]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs md:text-sm font-display">{feature}</h4>
                    <p className="text-brand-muted-gray text-[10px] mt-1">Included in standard monthly contract deliverables.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step by step Process */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 mb-20 text-left">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight mb-4">
              Execution Roadmap
            </h2>
            <p className="text-brand-muted-gray text-[10px] md:text-xs uppercase tracking-wider font-semibold">
              How we launch and scale your campaign
            </p>
          </div>

          <div className="flex flex-col gap-6 relative border-l border-white/5 pl-6 ml-4">
            {service.processSteps?.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0A0F1C] border-2 border-[#C7F64F]" />
                <h4 className="text-[10px] font-bold text-[#C7F64F] uppercase tracking-wider mb-1">Phase 0{idx + 1}</h4>
                <p className="text-xs md:text-sm text-slate-200 font-medium font-sans">{step}</p>
              </div>
            )) || (
              <div className="text-xs text-brand-muted-gray italic">
                Crawl, Audits, Strategy Blueprints, Technical Setup, Launch, and Continuous A/B split optimization.
              </div>
            )}
          </div>
        </section>

        {/* Expected outcomes section */}
        <section className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-[#C7F64F]/25 text-center flex flex-col items-center gap-6 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight">
              Expected Business Deliverables
            </h2>
            <p className="text-brand-muted-gray text-[10px] md:text-xs uppercase tracking-widest font-bold">
              Target KPIs and growth structures
            </p>
            
            <ul className="flex flex-col gap-3.5 max-w-md text-left w-full">
              {service.expectedOutcomes?.map((outcome, idx) => (
                <li key={idx} className="flex gap-3 text-xs md:text-sm text-slate-300">
                  <Check className="w-5 h-5 text-[#C7F64F] shrink-0" />
                  <span>{outcome}</span>
                </li>
              )) || (
                <li className="flex gap-3 text-xs md:text-sm text-slate-300">
                  <Check className="w-5 h-5 text-[#C7F64F] shrink-0" />
                  <span>Predictable lead pipelines, improved conversion efficiency, and full transparent attribution.</span>
                </li>
              )}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full justify-center">
              <Link
                href="/free-audit"
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md"
              >
                <span>Request Free Service Audit</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
