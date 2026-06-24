import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, User, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogArticles } from "../page";

// Generate static params for static builds
export async function generateStaticParams() {
  return blogArticles.map((b) => ({
    slug: b.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogArticles.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        <article className="max-w-3xl mx-auto px-6 md:px-8 text-left">
          
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-muted-gray hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Insights</span>
          </Link>

          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-semibold uppercase tracking-wider">
              <span className="text-[#C7F64F]">{post.category}</span>
              <span className="text-brand-muted-gray flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{post.date}</span>
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 border-y border-white/5 py-4">
              <div className="w-10 h-10 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center font-bold text-[#C7F64F] font-display">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-white">{post.author}</p>
                <p className="text-[9px] text-brand-muted-gray uppercase tracking-widest font-semibold mt-0.5">Campaign Specialist &bull; {post.readTime}</p>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="text-slate-300 text-xs md:text-sm leading-relaxed flex flex-col gap-6 font-sans">
            <p className="text-white font-medium text-sm md:text-base">
              {post.excerpt}
            </p>
            <p>
              Achieving digital scale in today's landscape requires shifting away from vanity optimization toward high-intent conversion funnel alignments. Whether mapping organic semantic search profiles or executing paid media bids, the priority is minimizing the blended Cost Per Acquisition (CPA) while maintaining volume.
            </p>
            <h3 className="text-base md:text-lg font-bold text-white font-display mt-4">
              1. Structuring Attributable KPI Silos
            </h3>
            <p>
              Before allocating budgets or scheduling links, marketing managers must audit baseline site metrics. This includes reviewing Core Web Vitals (LCP, FID, CLS), auditing Google Tag Manager analytics tags, and mapping precise conversion goal events.
            </p>
            <h3 className="text-base md:text-lg font-bold text-white font-display mt-4">
              2. Aligning Traffic to Purchase Intent
            </h3>
            <p>
              Organic content should directly solve transactional challenges. Rather than targeting top-of-funnel informational queries that fail to convert, content teams must focus resources on category page schema optimization and product keyword siloing.
            </p>
            <p className="bg-[#121A2C]/60 border-l-4 border-[#C7F64F] p-5 rounded-r-2xl text-xs text-slate-200 italic my-2">
              &ldquo;Scale bottom-line revenue outcomes, not just empty page clicks.&rdquo;
            </p>
            <p>
              As campaign operations mature, A/B testing ad creative loops and scheduling regular performance reviews insulates scaling businesses from search algorithm updates and CPC inflation.
            </p>
          </div>

          {/* CTA Banner */}
          <div className="glass-panel rounded-3xl p-8 border border-[#C7F64F]/20 bg-[#121A2C]/50 text-center flex flex-col items-center gap-6 mt-16 shadow-2xl">
            <h3 className="text-base md:text-lg font-bold font-display text-white tracking-tight">
              Ready to Apply This Growth Architecture to Your Brand?
            </h3>
            <p className="text-brand-muted-gray text-[11px] md:text-xs max-w-md">
              Get in touch with Harish and the High Impact Team today. Request your free, comprehensive 48-hour digital campaign audit.
            </p>
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md"
            >
              <span>Get Free Growth Audit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}
