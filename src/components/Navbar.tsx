"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Lock, ArrowUpRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Resources", href: "/blog", hasDropdown: true },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0F1C]/90 backdrop-blur-md border-b border-white/5 py-4 shadow-lg"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          {/* Logo icon matching the mock */}
          <div className="w-8 h-8 flex items-end gap-[3px] p-[3px]">
            <span className="w-[6px] h-[40%] bg-[#C7F64F] rounded-sm transition-all group-hover:h-[50%]" />
            <span className="w-[6px] h-[70%] bg-[#C7F64F] rounded-sm transition-all group-hover:h-[80%]" />
            <span className="w-[6px] h-[100%] bg-[#C7F64F] rounded-sm transition-all group-hover:h-[90%]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white font-display">
              Techby<span className="text-white">HIT</span>
            </span>
            <span className="text-[7.5px] text-brand-muted-gray uppercase tracking-[0.2em] font-semibold leading-none mt-[2px]">
              High Impact Team
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-xs font-semibold tracking-wide transition-all relative py-1 hover:text-white flex items-center gap-1 ${
                      isActive ? "text-white" : "text-brand-muted-gray"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                    {isActive && link.name === "Home" && (
                      <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-[#C7F64F] rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="h-5 w-[1px] bg-white/10" />

          {/* Portal & CTA buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white hover:bg-white/5 transition-all"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Portal</span>
            </Link>

            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] rounded-xl hover:bg-[#D9FF72] transition-all shadow-md"
            >
              <span>Get Free Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-brand-muted-gray hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[73px] bg-[#0A0F1C]/98 z-40 flex flex-col p-6 animate-fade-in border-t border-white/5">
          <ul className="flex flex-col gap-6 mb-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-semibold block transition-all py-1 ${
                      isActive ? "text-[#C7F64F]" : "text-brand-muted-gray"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/admin/login"
                onClick={() => setIsOpen(false)}
                className="text-base font-semibold flex items-center gap-2 py-1 text-brand-muted-gray hover:text-white"
              >
                <Lock className="w-5 h-5" />
                <span>Portal Login</span>
              </Link>
            </li>
          </ul>

          <Link
            href="/free-audit"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3.5 text-sm font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] rounded-xl hover:bg-[#D9FF72] transition-all shadow-lg"
          >
            Get Free Audit
          </Link>
        </div>
      )}
    </header>
  );
}
