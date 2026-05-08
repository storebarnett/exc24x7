import { Link } from "wouter";
import { Phone, MapPin } from "lucide-react";
import { horizontalLogo } from "@/lib/logos";

const legalLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/license", label: "License Agreement" },
  { href: "/refund", label: "Refund Policy" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const serviceLinks = [
  { href: "/downloads", label: "Download Center" },
  { href: "/support", label: "Support Tickets" },
  { href: "/partner", label: "Become a Partner" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <img
                src={horizontalLogo}
                alt="Excellence24x7"
                className="h-10 w-auto object-contain brightness-0 invert"
                loading="lazy"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Professional IT solutions for individuals and businesses. Trusted support, proven results.
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                <span>140 City Park Ave, Portsmouth, VA 23701</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <a href="tel:7573938481" className="hover:text-white transition-colors">(757) 393-8481</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Platforms</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Windows 10 / 11</li>
              <li>macOS (Intel & Apple Silicon)</li>
              <li>Linux (Ubuntu, Debian, Fedora)</li>
              <li>Android 8.0+</li>
              <li>iOS 14+</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Excellence24x7. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Independent IT Solutions Provider — Portsmouth, Virginia
          </p>
        </div>
      </div>
    </footer>
  );
}
