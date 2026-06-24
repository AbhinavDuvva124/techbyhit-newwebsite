import Link from "next/link";
import { Check, Star, Users, Award, Shield, Milestone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  const team = [
    {
      name: "Harish Chandra",
      role: "Founder & Growth Director",
      bio: "Over 8 years scaling Indian and global startups. Managed ₹5Cr+ in paid acquisitions and pioneered semantic search frameworks.",
      achievements: ["Scaled D2C Apparel client to 4.8x ROAS", "Ranked 150+ keywords on page 1 of Google"],
      avatar: "H",
    },
    {
      name: "Anjali Sharma",
      role: "Head of SEO & Content Strategy",
      bio: "Technical SEO consultant specializing in e-commerce architectures, content siloing, and programmatic search scale.",
      achievements: ["Grew SaaS organic traffic by 320%", "Optimized site speeds to under 1.5s mobile LCP"],
      avatar: "A",
    },
    {
      name: "Siddharth Verma",
      role: "Lead Paid Media Buyer",
      bio: "Former advertising lead expert in Google PMax, Meta Custom Audiences, retargeting funnels, and CRM pipeline attribution.",
      achievements: ["Reduced B2B cost-per-lead by 45%", "Managed high-volume Google Ads campaigns"],
      avatar: "S",
    },
  ];

  const milestones = [
    { year: "2018", title: "Agency Inception", desc: "Launched TechbyHIT as a specialized SEO and web development shop." },
    { year: "2020", title: "Performance Ads Pivot", desc: "Integrated comprehensive media buying and Facebook/Google ads scaling." },
    { year: "2022", title: "The 100-Brand Milestone", desc: "Scaled campaign systems to support over 100 active retail and SaaS businesses." },
    { year: "2024", title: "High Impact Team (HIT) Upgrade", desc: "Rebranded around full-suite data analytics and direct attribution models." },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Lime Glow Effects */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[150px] pointer-events-none" />

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-20 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20 self-center lg:self-start">
                Who We Are
              </span>
              <h1 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                An Elite Growth Team <br />
                Built for High Impact
              </h1>
              <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed max-w-2xl">
                TechbyHIT stands for **High Impact Team**. We are not a generalist agency handling generic branding posts. We are technical digital marketing architects who engineer lead flow, search visibility, and client acquisitions.
              </p>
            </div>
            
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-[380px] glass-panel rounded-3xl p-8 border border-white/5 shadow-2xl flex flex-col gap-6 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center text-[#C7F64F]">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-display">Our Commitment</h3>
                <p className="text-brand-muted-gray text-xs leading-relaxed">
                  We trade in hard evidence. If a strategy doesn't lower your acquisition costs or lift your bottom-line revenue, we adapt it. Fast.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Core Values */}
        <section className="bg-[#101726]/40 border-y border-white/5 py-20 mb-24">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight mb-4">
                Operating Principles
              </h2>
              <p className="text-brand-muted-gray text-[10px] md:text-xs uppercase tracking-wider font-semibold">
                Our code of campaign execution
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Attribution and Transparency", desc: "No vanity screenshots. We link all campaigns directly to Google Analytics 4, tracking actual conversion values and leads.", icon: <Award className="w-6 h-6 text-[#C7F64F]" /> },
                { title: "Continuous Optimizations", desc: "We run ongoing A/B tests on landing pages, search queries, negatives, and ad copy to continually squeeze down CPAs.", icon: <Users className="w-6 h-6 text-[#C7F64F]" /> },
                { title: "Speed to Launch", desc: "We operate with rapid timelines. New landing pages, search campaigns, and optimizations deploy inside 72 hours.", icon: <Milestone className="w-6 h-6 text-[#C7F64F]" /> },
              ].map((value, i) => (
                <div key={i} className="glass-panel rounded-2xl p-8 border border-white/5 flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white font-display tracking-tight">{value.title}</h3>
                  <p className="text-brand-muted-gray text-xs leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
              High Impact Leaders
            </span>
            <h2 className="text-3xl font-bold font-display text-white tracking-tight mt-4 mb-4">
              Meet the Growth Architects
            </h2>
            <p className="text-brand-muted-gray text-xs md:text-sm">
              The specialists configuring your search profiles and managing your ad spend budgets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((leader, i) => (
              <div key={i} className="glass-panel rounded-3xl p-8 border border-white/5 flex flex-col justify-between hover:border-[#C7F64F]/25 transition-all">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-[#C7F64F]/10 border-2 border-[#C7F64F]/45 flex items-center justify-center font-extrabold text-xl text-[#C7F64F] font-display">
                      {leader.avatar}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base md:text-lg font-display">{leader.name}</h3>
                      <p className="text-[10px] text-[#C7F64F] font-bold uppercase tracking-wider">{leader.role}</p>
                    </div>
                  </div>

                  <p className="text-brand-muted-gray text-xs leading-relaxed mb-6">
                    {leader.bio}
                  </p>

                  <hr className="border-white/5 my-4" />

                  {/* Achievements */}
                  <h4 className="text-[9px] uppercase tracking-widest text-white font-bold mb-3">Key Achievements</h4>
                  <ul className="flex flex-col gap-2 mb-6">
                    {leader.achievements.map((ach, idx) => (
                      <li key={idx} className="flex gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-[#C7F64F] shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 text-[9px] font-bold uppercase tracking-wider text-slate-200 border border-white/10 hover:border-[#C7F64F]/45 rounded-xl transition-all"
                >
                  Verify LinkedIn Profile
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline / Milestones */}
        <section className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight mb-4">
              Our Growth History
            </h2>
            <p className="text-brand-muted-gray text-[10px] md:text-xs uppercase tracking-wider font-semibold">
              The roadmap that forged the High Impact Team
            </p>
          </div>

          <div className="flex flex-col gap-8 relative border-l border-white/5 pl-6 md:pl-8 ml-4">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1 w-4 h-4 rounded-full bg-[#0A0F1C] border-2 border-[#C7F64F] group-hover:bg-[#C7F64F] transition-all" />
                
                <span className="text-xs font-extrabold text-[#C7F64F] font-display block mb-1">
                  {milestone.year}
                </span>
                <h3 className="text-base font-bold text-white font-display tracking-tight mb-2">
                  {milestone.title}
                </h3>
                <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
                  {milestone.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
