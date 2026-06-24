"use client";

import { useState } from "react";
import { Check, ShieldCheck, Send, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function FreeAuditLanding() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [adSpend, setAdSpend] = useState("None / Organic Focus");
  const [goals, setGoals] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact || !website) return;

    setLoading(true);

    setTimeout(() => {
      try {
        const stored = localStorage.getItem("techbyhit_messages");
        const messages = stored ? JSON.parse(stored) : [];

        const newAuditRequest = {
          id: "m_audit_" + Date.now(),
          name,
          contact,
          service: "Free Growth Audit",
          message: `Website: ${website} | Ad Spend: ${adSpend} | Goals: ${goals || "Not specified."}`,
          date: new Date().toLocaleDateString(),
          status: "unread",
        };

        messages.push(newAuditRequest);
        localStorage.setItem("techbyhit_messages", JSON.stringify(messages));

        setSuccess(true);
        setName("");
        setContact("");
        setWebsite("");
        setGoals("");
      } catch (err) {
        alert("An error occurred during submission.");
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Offer Details */}
            <div className="lg:col-span-6 flex flex-col gap-6 text-left">
              <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>Value Offer (Worth ₹15,000)</span>
              </span>

              <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                Get a Comprehensive <br />
                Digital Growth Audit
              </h1>

              <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
                We will crawl your website code layout, audit competitor search rankings, analyze conversion drop-offs, and outline high-impact keyword silos — 100% free of charge.
              </p>

              <hr className="border-white/5 my-2" />

              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-display">
                What You Receive in 48 Hours:
              </h3>

              <ul className="flex flex-col gap-3.5">
                {[
                  "Technical speed & SEO crawl logs",
                  "Top 10 competitor keyword gap matrix",
                  "Ad-copy and landing page CRO audit list",
                  "3 high-impact recommendations for immediate ROI scale"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-xs text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#C7F64F]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4 items-center mt-4">
                <span className="text-xs text-brand-muted-gray flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#C7F64F]" />
                  100% confidential
                </span>
                <span className="text-xs text-brand-muted-gray flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#C7F64F]" />
                  No credit card required
                </span>
              </div>
            </div>

            {/* Right Column: High-conversion form */}
            <div className="lg:col-span-6">
              <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5 bg-[#121A2C]/50 shadow-2xl relative text-left">
                
                {success ? (
                  <div className="p-8 text-center flex flex-col items-center gap-4 animate-fade-in">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400">
                      <Check className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Growth Audit Requested</h4>
                      <p className="text-brand-muted-gray text-xs mt-1">
                        We have logged your website parameters. Our audit team will complete your report and email it within 48 business hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="px-4 py-2 border border-white/10 rounded-xl text-xs font-semibold uppercase text-brand-muted-gray hover:text-white"
                    >
                      Submit Another Site
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <h3 className="text-base font-bold font-display text-white mb-4 text-center">
                      Configure Audit Parameters
                    </h3>

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Amit Patel"
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Email or Phone</label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="e.g. amit@fashionhub.in"
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    {/* Website */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Website URL</label>
                      <input
                        type="text"
                        required
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="e.g. https://fashionhub.in"
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    {/* Ad Spend */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Current Monthly Ad Spend</label>
                      <select
                        value={adSpend}
                        onChange={(e) => setAdSpend(e.target.value)}
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      >
                        <option value="None / Organic Focus">None / Organic Search Focus</option>
                        <option value="Under ₹50,000/mo">Under ₹50,000/month</option>
                        <option value="₹50,000 - ₹2,00,000/mo">₹50,000 - ₹2,00,000/month</option>
                        <option value="Over ₹2,00,000/mo">Over ₹2,00,000/month</option>
                      </select>
                    </div>

                    {/* Goals */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Primary Growth Challenge</label>
                      <textarea
                        rows={3}
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder="e.g. CAC is too high, traffic is flat, need SaaS demos..."
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md mt-2 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Validating site URL...</span>
                      ) : (
                        <>
                          <span>Submit Audit Request</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
                
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
