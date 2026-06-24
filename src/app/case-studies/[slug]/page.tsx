import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck, TrendingUp, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { caseStudiesData } from "@/data/constants";

// Generate static params for safety during static optimization
export async function generateStaticParams() {
  return caseStudiesData.map((c) => ({
    slug: c.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = caseStudiesData.find((c) => c.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[10%] right-0 w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Header */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-16 text-left">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="text-[10px] font-semibold text-brand-muted-gray uppercase tracking-widest">
              {project.industry}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight max-w-4xl mb-6">
            {project.title}
          </h1>

          {/* Client profile meta card */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
            <div>
              <p className="text-brand-muted-gray uppercase tracking-wider font-semibold text-[9px] mb-1">Partner Client</p>
              <p className="font-bold text-white text-sm md:text-base">{project.client}</p>
              <p className="text-brand-muted-gray text-xs mt-0.5">{project.businessModel}</p>
            </div>
            <div>
              <p className="text-brand-muted-gray uppercase tracking-wider font-semibold text-[9px] mb-1">Baseline State</p>
              <p className="font-semibold text-slate-200 text-xs md:text-sm leading-relaxed">{project.startingStats}</p>
            </div>
          </div>
        </section>

        {/* Key outcome metrics grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.results.map((res, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#0b1020]/45 border border-white/5 flex flex-col justify-center items-center text-center sm:items-start sm:text-left hover:border-[#C7F64F]/20 transition-colors"
              >
                <span className="text-[10px] text-brand-muted-gray uppercase tracking-wider font-semibold">
                  {res.label}
                </span>
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#C7F64F] font-display mt-2 mb-1">
                  {res.value}
                </h3>
                <span className="text-xs text-brand-muted-gray font-medium">
                  {res.sublabel}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge & Strategy Detail */}
        <section className="max-w-4xl mx-auto px-6 md:px-8 mb-20 grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold font-display text-white border-b border-white/5 pb-2">
              The Challenge
            </h3>
            <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold font-display text-white border-b border-white/5 pb-2">
              Restructuring Strategy
            </h3>
            <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
              {project.strategy}
            </p>
          </div>
        </section>

        {/* Execution Steps Checklists */}
        <section className="bg-[#101726]/40 border-y border-white/5 py-20 mb-20">
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-left">
            <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-10 text-center">
              Campaign Execution Checklists
            </h3>
            
            <div className="flex flex-col gap-5">
              {project.execution.map((step, idx) => (
                <div key={idx} className="glass-panel rounded-2xl p-5 border border-white/5 flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center shrink-0 text-[#C7F64F] text-xs font-bold font-display">
                    {idx + 1}
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed self-center">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Business result details */}
        <section className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-[#C7F64F]/25 text-center flex flex-col items-center gap-6 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <TrendingUp className="w-6 h-6 animate-pulse" />
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
              Final Campaign Business Result
            </h3>
            
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xl">
              &ldquo;{project.finalBusinessResult}&rdquo;
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full justify-center">
              <Link
                href="/free-audit"
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md"
              >
                <span>Book Similar Strategy Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
