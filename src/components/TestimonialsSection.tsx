"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonialsData } from "@/data/constants";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  return (
    <section className="py-24 bg-[#0A0F1C] relative overflow-hidden">
      {/* Lime Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#C7F64F]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white tracking-tight mb-4">
            Hear From Our Partners
          </h2>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-xl mx-auto">
            We let our outcomes do the talking. Here is how we have helped scaling businesses claim search dominance and maximize their sales pipelines.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-panel rounded-3xl p-8 md:p-12 border border-white/5 shadow-2xl overflow-hidden">
            {/* Massive decorative quote mark */}
            <Quote className="absolute -top-4 -left-2 w-28 h-28 text-white/5 pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-6 md:gap-8">
              {/* Star Rating & Outcome Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonialsData[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />
                  ))}
                </div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/25 text-[#C7F64F] text-xs font-bold tracking-wide">
                  {testimonialsData[activeIndex].outcome}
                </span>
              </div>

              {/* Quote Content */}
              <blockquote className="text-sm md:text-lg font-medium text-slate-100 italic leading-relaxed font-sans">
                &ldquo;{testimonialsData[activeIndex].quote}&rdquo;
              </blockquote>

              <hr className="border-white/5 my-2" />

              {/* Author & Slider Controls */}
              <div className="flex items-center justify-between gap-6">
                <div>
                  <cite className="not-italic font-bold text-white text-sm md:text-base block">
                    {testimonialsData[activeIndex].author}
                  </cite>
                  <span className="text-[10px] md:text-xs text-brand-muted-gray">
                    {testimonialsData[activeIndex].role}, {testimonialsData[activeIndex].company}
                  </span>
                </div>

                <div className="flex gap-3 shrink-0">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-muted-gray hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-muted-gray hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-8 bg-[#C7F64F]" : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
