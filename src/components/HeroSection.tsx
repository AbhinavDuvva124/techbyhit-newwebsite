"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronUp } from "lucide-react";

export default function HeroSection() {
  const trustPoints = [
    { title: "No Contract Required", desc: "Cancel operations anytime" },
    { title: "Transparent Syncing", desc: "Real-time dashboard portals" },
    { title: "ROI Data Focused", desc: "Measurable growth campaigns" },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  } as any;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  } as any;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 bg-[#0A0F1C] overflow-hidden">
      
      {/* Background Lighting & FX */}
      {/* Soft blue glow bottom-left */}
      <div className="absolute bottom-[10%] left-[-15%] w-[650px] h-[650px] bg-[#3B82F6]/5 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Soft green/lime glow top-right */}
      <div className="absolute top-[10%] right-[-15%] w-[650px] h-[650px] bg-[#C7F64F]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle Indigo transitional glow behind layout */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#6366F1]/3 rounded-full blur-[130px] pointer-events-none" />

      {/* Fine Dotted Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-transparent to-[#0A0F1C]/40 pointer-events-none" />

      {/* CONNECTING LIGHT TRAIL (Flow between Left Text and Right Dashboard) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0" viewBox="0 0 1440 900" fill="none">
        {/* Core static path */}
        <motion.path
          d="M 380 420 C 580 420, 620 280, 800 280"
          stroke="url(#flowLineGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        {/* Animating glowing particle stream */}
        <motion.path
          d="M 380 420 C 580 420, 620 280, 800 280"
          stroke="#C7F64F"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, pathOffset: 0 }}
          animate={{ pathLength: 0.15, pathOffset: 1 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />
        <defs>
          <linearGradient id="flowLineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C7F64F" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Content Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex flex-col gap-6 text-left w-full"
          >
            
            {/* Eyebrow badge */}
            <motion.div
              variants={itemVariants}
              className="self-start inline-flex items-center px-4 py-1.5 rounded-full bg-[#C7F64F]/5 border border-[#C7F64F]/15 backdrop-blur-sm"
            >
              <span className="text-[9px] uppercase tracking-[0.15em] font-extrabold text-[#C7F64F]">
                growth marketing operating system
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold font-display leading-[1.1] lg:leading-[1.08] tracking-tight text-white"
            >
              We Build Growth <br />
              Systems That <br />
              Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C7F64F] to-[#D9FF72] drop-shadow-[0_0_12px_rgba(199,246,79,0.15)]">Real Results</span>
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm md:text-base text-brand-muted-gray leading-relaxed max-w-lg"
            >
              Data-driven digital marketing campaigns and technical search architectures engineered to capture traffic, scale leads, and maximize your pipeline ROAS.
            </motion.p>

            {/* CTA Buttons - Responsive Stacked on mobile */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2 w-full sm:w-auto">
              <div className="relative group w-full sm:w-auto">
                {/* Glow ring behind button */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#C7F64F] to-[#D9FF72] rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse" />
                <Link
                  href="/free-audit"
                  className="relative inline-flex items-center justify-center gap-1.5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] rounded-xl hover:bg-[#D9FF72] transition-all shadow-lg hover:scale-[1.02] duration-200 w-full sm:w-auto"
                >
                  <span>Book a Free Growth Audit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-1.5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white border border-white/10 hover:border-white/20 bg-white/2 hover:bg-white/5 rounded-xl transition-all hover:scale-[1.02] duration-200 w-full sm:w-auto"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Trust points with a left accent keyline */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6 border-l-2 border-[#C7F64F]/20 pl-4 sm:pl-5 py-1 text-left w-full"
            >
              {trustPoints.map((pt, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-bold text-white leading-none">{pt.title}</span>
                    <span className="text-[9.5px] text-brand-muted-gray mt-1 leading-none">{pt.desc}</span>
                  </div>
                </div>
              ))}
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE: Levitating/Floating Dashboard Mockup (Asymmetric Composition) */}
          <div className="lg:col-span-7 w-full flex justify-center items-center relative min-h-[460px] sm:min-h-[520px] mt-8 lg:mt-0 px-2 sm:px-0 overflow-hidden sm:overflow-visible">
            
            {/* Dashboard Container (Slight rotation for organic overlap visual weight) */}
            <div className="w-full max-w-[580px] relative z-10">
              
              {/* Widget 1: Main Revenue Chart Card (Rotates and Levitates) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -8, 0],
                }}
                transition={{
                  scale: { duration: 0.4 },
                  y: {
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut"
                  }
                }}
                className="w-[85%] sm:w-[75%] rounded-2xl bg-[#121A2C]/80 border border-white/5 p-5 relative overflow-hidden backdrop-blur-md shadow-2xl rotate-[-0.5deg]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C7F64F]/2 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex justify-between items-center text-[9px] text-brand-muted-gray uppercase tracking-wider font-semibold mb-3">
                  <span>Revenue Operations</span>
                  <ChevronUp className="w-3.5 h-3.5 text-brand-muted-gray" />
                </div>
                
                <div className="flex items-baseline gap-2 mb-2 text-left">
                  <span className="text-2xl font-extrabold text-white font-display">₹ 8,42,450</span>
                </div>

                <div className="flex items-center gap-1.5 text-[9px] text-[#C7F64F] font-semibold mb-4 text-left">
                  <span>↑ 28.6%</span>
                  <span className="text-brand-muted-gray">vs last month</span>
                </div>

                {/* Revenue Line Chart with Draw-in effect */}
                <div className="w-full h-24 relative mt-2">
                  <svg viewBox="0 0 300 90" className="w-full h-full" preserveAspectRatio="none">
                    <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    
                    <defs>
                      <linearGradient id="revenueChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C7F64F" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#C7F64F" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Filled Gradient Underneath */}
                    <path
                      d="M 0 80 C 40 78, 60 62, 90 70 C 120 78, 140 45, 180 60 C 220 75, 240 30, 270 42 C 285 42, 290 22, 300 25 L 300 90 L 0 90 Z"
                      fill="url(#revenueChartGrad)"
                    />

                    {/* Chart line with draw path animation */}
                    <motion.path
                      d="M 0 80 C 40 78, 60 62, 90 70 C 120 78, 140 45, 180 60 C 220 75, 240 30, 270 42 C 285 42, 290 22, 300 25"
                      fill="none"
                      stroke="#C7F64F"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
                    />

                    {/* Glowing peak node */}
                    <circle cx="270" cy="42" r="4.5" fill="#C7F64F" />
                    <circle cx="270" cy="42" r="9" fill="#C7F64F" fillOpacity="0.3" />
                  </svg>

                  {/* Tooltip Badge at Peak */}
                  <div className="absolute top-[8px] right-[25px] bg-[#C7F64F] text-[#0A0F1C] text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-lg font-display">
                    ₹8.4L
                  </div>
                </div>
              </motion.div>

              {/* Widget 2: Conversions Donut Card (Overlaps top-right and levitates faster) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  scale: { duration: 0.4, delay: 0.1 },
                  y: {
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut"
                  }
                }}
                className="absolute right-2 sm:right-0 top-[-15px] sm:top-[-25px] w-[45%] sm:w-[45%] rounded-2xl bg-[#121A2C]/80 border border-white/5 p-4 flex flex-col justify-between backdrop-blur-md shadow-2xl z-20"
              >
                <span className="text-[9px] text-brand-muted-gray uppercase tracking-wider font-semibold text-left">Conversions Target</span>
                
                {/* Circular Donut ring with draw effect */}
                <div className="relative w-16 h-16 mx-auto my-3 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="3" />
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="15.915"
                      fill="none"
                      stroke="#C7F64F"
                      strokeWidth="3.2"
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      animate={{ strokeDashoffset: 28 }} // 72% complete
                      transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-xs font-bold text-white font-display">72%</span>
                  </div>
                </div>
                
                <span className="text-[8px] text-brand-muted-gray text-center block mt-1 font-medium">↑ 35.4% vs last week</span>
              </motion.div>

              {/* Widget 3: Metrics summary grid (Overlaps bottom-left) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -7, 0],
                }}
                transition={{
                  scale: { duration: 0.4, delay: 0.2 },
                  y: {
                    repeat: Infinity,
                    duration: 6.5,
                    ease: "easeInOut"
                  }
                }}
                className="absolute left-2 sm:left-[-20px] bottom-[-10px] sm:bottom-[-20px] w-[60%] sm:w-[65%] rounded-2xl bg-[#121A2C]/85 border border-[#C7F64F]/10 p-4 flex flex-col gap-3.5 backdrop-blur-md shadow-2xl z-20 rotate-[0.5deg]"
              >
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[9px] text-brand-muted-gray uppercase tracking-wider font-semibold">Real-Time Performance</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-left">
                  {/* Metric 1 */}
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-muted-gray uppercase">Traffic</span>
                    <span className="text-[11px] font-extrabold text-white font-display mt-0.5">32.8K</span>
                    <span className="text-[8px] text-green-400 font-semibold mt-0.5">↑ 32%</span>
                  </div>
                  {/* Metric 2 */}
                  <div className="flex flex-col border-l border-white/5 pl-2">
                    <span className="text-[8px] text-brand-muted-gray uppercase">Leads</span>
                    <span className="text-[11px] font-extrabold text-white font-display mt-0.5">4,945</span>
                    <span className="text-[8px] text-[#F97316] font-semibold mt-0.5">↑ 45%</span>
                  </div>
                  {/* Metric 3 */}
                  <div className="flex flex-col border-l border-white/5 pl-2">
                    <span className="text-[8px] text-brand-muted-gray uppercase">Avg ROAS</span>
                    <span className="text-[11px] font-extrabold text-white font-display mt-0.5">4.7x</span>
                    <span className="text-[8px] text-[#3B82F6] font-semibold mt-0.5">↑ 24%</span>
                  </div>
                </div>
              </motion.div>

              {/* Widget 4: Social proof / ratings (Overlaps bottom-right) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -5, 0],
                }}
                transition={{
                  scale: { duration: 0.4, delay: 0.3 },
                  y: {
                    repeat: Infinity,
                    duration: 5.5,
                    ease: "easeInOut"
                  }
                }}
                className="absolute right-2 sm:right-[-10px] bottom-[-30px] sm:bottom-[-45px] w-[50%] sm:w-[50%] rounded-2xl bg-[#121A2C]/80 border border-white/5 p-3 flex flex-col gap-2.5 backdrop-blur-md shadow-2xl z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2 shrink-0">
                    <div className="w-6 h-6 rounded-full border border-[#121A2C] bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-[7px] font-bold text-white">JD</div>
                    <div className="w-6 h-6 rounded-full border border-[#121A2C] bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-[7px] font-bold text-white">SM</div>
                    <div className="w-6 h-6 rounded-full border border-[#121A2C] bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center text-[7px] font-bold text-white">RK</div>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-bold text-white leading-none">200+ Businesses Scaled</span>
                    <span className="text-[7.5px] text-brand-muted-gray mt-0.5 leading-none">Organic growth campaigns</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="w-2.5 h-2.5 text-brand-gold fill-brand-gold" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[8px] text-brand-muted-gray font-semibold leading-none">4.9/5 Average rating</span>
                </div>
              </motion.div>

            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
