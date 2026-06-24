import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageSquare, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { name: "Search Engine Optimization", href: "/services/seo" },
    { name: "Social Media Marketing", href: "/services/social-media" },
    { name: "PPC & Performance Ads", href: "/services/ppc" },
    { name: "Web Design & Dev", href: "/services/web-development" },
  ];

  const quickLinks = [
    { name: "About Our Team", href: "/about" },
    { name: "Our Case Studies", href: "/case-studies" },
    { name: "Pricing Packages", href: "/pricing" },
    { name: "Free Growth Audit", href: "/free-audit" },
    { name: "Contact Hub", href: "/contact" },
  ];

  return (
    <footer className="bg-[#0A0F1C] border-t border-white/5 pt-16 pb-8 relative z-10 overflow-hidden">
      {/* Background radial highlight in lime */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#C7F64F]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 flex items-end gap-[3px] p-[3px]">
                <span className="w-[6px] h-[40%] bg-[#C7F64F] rounded-sm" />
                <span className="w-[6px] h-[70%] bg-[#C7F64F] rounded-sm" />
                <span className="w-[6px] h-[100%] bg-[#C7F64F] rounded-sm" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white font-display">
                  Techby<span className="text-white">HIT</span>
                </span>
                <span className="text-[7.5px] text-brand-muted-gray uppercase tracking-[0.2em] font-semibold leading-none mt-[2px]">
                  High Impact Team
                </span>
              </div>
            </Link>

            <p className="text-xs md:text-sm text-brand-muted-gray leading-relaxed max-w-xs">
              We engineer scalable growth engines for ambitious brands, blending premium technical strategy with highly optimized digital campaigns.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/techbyhit"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-brand-muted-gray hover:text-[#C7F64F] hover:border-[#C7F64F]/45 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@techbyhit.com"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-brand-muted-gray hover:text-[#C7F64F] hover:border-[#C7F64F]/45 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917719606181?text=Hi%20TechbyHIT%20Team"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-brand-muted-gray hover:text-green-500 hover:border-green-500/45 transition-all"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6 font-display">
              Services We Master
            </h4>
            <ul className="flex flex-col gap-3.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-brand-muted-gray hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6 font-display">
              Company
            </h4>
            <ul className="flex flex-col gap-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-brand-muted-gray hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6 font-display">
              Contact Info
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                <a
                  href="tel:+917719606181"
                  className="text-xs md:text-sm text-brand-muted-gray hover:text-white transition-colors"
                >
                  +91 7719606181
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                <a
                  href="mailto:contact@techbyhit.com"
                  className="text-xs md:text-sm text-brand-muted-gray hover:text-white transition-colors"
                >
                  contact@techbyhit.com
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#C7F64F] shrink-0 mt-0.5" />
                <span className="text-xs md:text-sm text-brand-muted-gray">
                  Hyderabad, Telangana, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] md:text-xs text-brand-muted-gray text-center sm:text-left">
            &copy; {currentYear} TechbyHIT Digital Marketing Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="text-[10px] md:text-xs text-brand-muted-gray hover:text-[#C7F64F] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-[10px] md:text-xs text-brand-muted-gray hover:text-[#C7F64F] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
