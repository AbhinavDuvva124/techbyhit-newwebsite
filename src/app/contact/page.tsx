"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactHub() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [service, setService] = useState("SEO Retainer");
  const [message, setMessage] = useState("");
  
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactInfo) return;

    setLoading(true);

    setTimeout(() => {
      try {
        const storedMessages = localStorage.getItem("techbyhit_messages");
        const messages = storedMessages ? JSON.parse(storedMessages) : [];

        const newMsg = {
          id: "m_" + Date.now(),
          name,
          contact: contactInfo,
          service,
          message: message || "No custom message provided.",
          date: new Date().toLocaleDateString(),
          status: "unread",
        };

        messages.push(newMsg);
        localStorage.setItem("techbyhit_messages", JSON.stringify(messages));

        setSuccess(true);
        setName("");
        setContactInfo("");
        setMessage("");
      } catch (err) {
        alert("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 bg-[#0A0F1C] relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] bg-[#C7F64F]/10 px-3.5 py-1 rounded-full border border-[#C7F64F]/20">
              Get In Touch
            </span>
            <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight mt-4 mb-4">
              Begin Your Growth Audit
            </h1>
            <p className="text-brand-muted-gray text-xs md:text-sm leading-relaxed">
              Have questions about deliverables or want to request custom pricing retainers? Drop us a line below or reach out via WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-6 md:p-10 border border-white/5 h-full text-left">
                <h3 className="text-base font-bold font-display text-white mb-6">
                  Intake Request Form
                </h3>

                {success ? (
                  <div className="p-8 rounded-2xl bg-green-500/10 border border-green-500/20 text-center flex flex-col items-center gap-4 animate-fade-in">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400">
                      <Check className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Inquiry Submitted Successfully</h4>
                      <p className="text-brand-muted-gray text-[11px] md:text-xs mt-1 max-w-sm">
                        Thank you for reaching out. A High Impact Team coordinator will contact you within 24 business hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="px-4 py-2 border border-white/10 rounded-xl text-xs font-semibold uppercase text-brand-muted-gray hover:text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Karan Johar"
                          className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">
                          Email / Phone
                        </label>
                        <input
                          type="text"
                          required
                          value={contactInfo}
                          onChange={(e) => setContactInfo(e.target.value)}
                          placeholder="e.g. contact@email.com"
                          className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">
                        Campaign Goal Focus
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors"
                      >
                        <option value="SEO Retainer">SEO Retainer (₹15k/mo)</option>
                        <option value="Performance Ads">Performance Ads (₹18k/mo)</option>
                        <option value="Web Design & Dev">Web Design & Dev (₹25k/proj)</option>
                        <option value="Custom Strategic Scope">Custom Strategic Scope</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">
                        Brief Project Details / Message
                      </label>
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your brand, current monthly baseline traffic/leads, and target timeline details..."
                        className="w-full bg-[#121A2C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-1.5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md mt-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Submitting intake form...</span>
                      ) : (
                        <>
                          <span>Send Intake Inquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              {/* Direct channels */}
              <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-5 text-left">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] font-display">
                  Direct Communications
                </h4>
                
                <ul className="flex flex-col gap-4">
                  <li className="flex gap-3">
                    <Phone className="w-5 h-5 text-[#C7F64F] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] uppercase text-brand-muted-gray font-semibold block">Phone</span>
                      <a href="tel:+917719606181" className="text-xs md:text-sm font-bold text-white hover:text-[#C7F64F]">
                        +91 7719606181
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="w-5 h-5 text-[#C7F64F] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] uppercase text-brand-muted-gray font-semibold block">Email</span>
                      <a href="mailto:contact@techbyhit.com" className="text-xs md:text-sm font-bold text-white hover:text-[#C7F64F]">
                        contact@techbyhit.com
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="w-5 h-5 text-[#C7F64F] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] uppercase text-brand-muted-gray font-semibold block">Headquarters</span>
                      <span className="text-xs md:text-sm text-slate-300">
                        Hyderabad, Telangana, India
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Chat action */}
              <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-4 text-left">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white font-display">
                  Need Immediate Answers?
                </h4>
                <p className="text-brand-muted-gray text-xs leading-relaxed">
                  Skip the form entirely and initiate a direct WhatsApp strategy chat with our growth director.
                </p>
                <a
                  href="https://wa.me/917719606181?text=Hi%20TechbyHIT%20Team"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-green-600 hover:bg-green-600/90 rounded-xl transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>

              {/* Reassurance list */}
              <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col gap-3 text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C7F64F] font-display">
                  Our Assurances
                </span>
                <ul className="flex flex-col gap-2 text-xs text-brand-muted-gray">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> <span>Clutch Verified 5.0 Rating</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> <span>Zero Long-Term Contract Lock-ins</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-[#C7F64F] shrink-0" /> <span>Real-Time attribution dashboards</span></li>
                </ul>
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
