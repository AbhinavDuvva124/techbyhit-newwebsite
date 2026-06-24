import Link from "next/link";
import { BookOpen, Calendar, ArrowRight, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

export const blogArticles: Article[] = [
  {
    id: "1",
    slug: "lower-ecommerce-cac",
    title: "How to Lower Customer Acquisition Cost (CAC) for E-Commerce Brands",
    excerpt: "With Meta CPMs rising, discover how to blend sustainable SEO keyword clusters with conversion rate optimizations to multiply margins.",
    category: "Paid Ads & CRO",
    date: "June 20, 2026",
    author: "Harish Chandra",
    readTime: "6 min read"
  },
  {
    id: "2",
    slug: "core-web-vitals-checklist",
    title: "The 2026 Core Web Vitals Checklist for Performance Sites",
    excerpt: "A technical breakdown of Next.js configurations, LCP optimization, semantic schema markups, and script loading protocols for search page-speed.",
    category: "Web Development",
    date: "May 14, 2026",
    author: "Anjali Sharma",
    readTime: "8 min read"
  },
  {
    id: "3",
    slug: "google-pmax-b2b",
    title: "Google Performance Max: Scalable Best Practices for B2B Lead Gen",
    excerpt: "Learn how to filter low-quality spam leads, restructure bidding priorities, and train Google's ad algorithm using CRM pipeline data.",
    category: "PPC & Advertising",
    date: "April 08, 2026",
    author: "Siddharth Verma",
    readTime: "5 min read"
  }
];

export default function BlogHub() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 text-center mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Digital Growth Insights</span>
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white tracking-tight leading-none mb-6">
            TechbyHIT Insights
          </h1>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Technical guides, marketing frameworks, and CRO case studies created by our architects.
          </p>
        </section>

        {/* Blog Posts list grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogArticles.map((post) => (
              <div
                key={post.id}
                className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5 flex flex-col justify-between hover:border-[#C7F64F]/25 transition-all group"
              >
                <div>
                  {/* Meta items */}
                  <div className="flex items-center justify-between gap-4 mb-4 text-[10px] text-brand-muted-gray uppercase font-semibold">
                    <span className="text-[#C7F64F] font-bold tracking-wide">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </span>
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-white font-display tracking-tight mb-3 group-hover:text-[#C7F64F] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-brand-muted-gray text-xs leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-300 font-medium flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#C7F64F]" />
                    <span>{post.author}</span>
                  </span>
                  
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#C7F64F] hover:text-white group-hover:gap-2 transition-all"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
