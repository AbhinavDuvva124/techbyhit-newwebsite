import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { caseStudiesData } from "@/data/constants";

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 text-center mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-4 animate-pulse">
            <Star className="w-3 h-3 fill-current" />
            <span>Verifiable Evidence Center</span>
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white tracking-tight leading-none mb-6">
            Our Case Studies
          </h1>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Transparent summaries of campaigns we restructured, keywords we ranked, and bottom-line revenue outcomes we scaled.
          </p>
        </section>

        {/* Case Studies Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col gap-12">
            {caseStudiesData.map((project) => (
              <div
                key={project.id}
                className="glass-panel rounded-3xl p-8 md:p-12 border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center hover:border-[#C7F64F]/20 transition-all group"
              >
                {/* Left Side: Summary Info */}
                <div className="lg:col-span-7 flex flex-col gap-5 text-left">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-[10px] font-bold uppercase tracking-wide">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-semibold text-brand-muted-gray uppercase tracking-widest">
                      {project.industry}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight group-hover:text-[#C7F64F] transition-colors">
                    {project.title}
                  </h2>

                  <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
                    {project.challenge}
                  </p>

                  <hr className="border-white/5 my-2" />

                  <div className="flex flex-col gap-1.5 text-[11px] text-slate-300">
                    <p>
                      <strong>Client Profile:</strong> {project.client} &bull; {project.businessModel}
                    </p>
                    <p className="text-brand-muted-gray">
                      <strong>Baseline State:</strong> {project.startingStats}
                    </p>
                  </div>
                </div>

                {/* Right Side: Key results cards */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                    {project.results.map((res, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-2xl bg-[#0b1020]/45 border border-white/5 flex flex-col justify-center items-center text-center lg:items-start lg:text-left"
                      >
                        <span className="text-[10px] text-brand-muted-gray uppercase tracking-wider font-semibold">
                          {res.label}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-[#C7F64F] font-display mt-1">
                          {res.value}
                        </h3>
                        <span className="text-[9px] text-brand-muted-gray mt-1">
                          {res.sublabel}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md w-full"
                  >
                    <span>Read Technical Audit Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
