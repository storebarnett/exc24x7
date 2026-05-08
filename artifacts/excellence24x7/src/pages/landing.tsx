import { useState } from "react";
import { Link } from "wouter";
import { Shield, Download, Headphones, Monitor, Smartphone, Apple, Globe, ChevronDown, ChevronUp, Star, ArrowRight, Lock, Zap, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useListFeaturedDownloads } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const services = [
  { icon: Shield, title: "Malware & Virus Removal", desc: "Comprehensive scanning and removal of malware, spyware, ransomware, and viruses from any device." },
  { icon: Monitor, title: "OS Repair", desc: "Fix corrupted system files, boot failures, blue screens, and operating system instability." },
  { icon: Zap, title: "Device Optimization", desc: "Speed up slow computers and devices with targeted performance tuning and cleanup." },
  { icon: Headphones, title: "Remote Tech Support", desc: "Secure remote sessions to diagnose and fix issues without you needing to leave home." },
  { icon: Users, title: "Business IT Support", desc: "Tailored IT support packages for small businesses, including network and endpoint management." },
  { icon: Lock, title: "Privacy & Security Tools", desc: "Deploy VPNs, firewalls, and privacy tools to keep your data and identity protected online." },
];

const platforms = [
  { label: "Windows", icon: Monitor, color: "text-blue-600 bg-blue-50" },
  { label: "macOS", icon: Apple, color: "text-gray-700 bg-gray-100" },
  { label: "Linux", icon: Globe, color: "text-orange-500 bg-orange-50" },
  { label: "Android", icon: Smartphone, color: "text-green-600 bg-green-50" },
  { label: "iOS / iPhone", icon: Smartphone, color: "text-purple-600 bg-purple-50" },
];

const testimonials = [
  { name: "Patricia M.", location: "Norfolk, VA", rating: 5, text: "Excellence24x7 saved my laptop from a ransomware attack. Professional, fast, and thorough. I couldn't be more relieved." },
  { name: "David R.", location: "Portsmouth, VA", rating: 5, text: "Remote support was seamless. The technician walked me through everything and had my system running like new in under two hours." },
  { name: "Sandra L.", location: "Chesapeake, VA", rating: 5, text: "Set up parental controls across all our family devices. Very patient and knowledgeable. Highly recommend their services." },
  { name: "James T.", location: "Virginia Beach, VA", rating: 5, text: "Been using their privacy tools for six months now. Noticeably fewer tracking issues and my connection feels more secure." },
];

const faqs = [
  { q: "What platforms do you support?", a: "We support Windows, macOS, Linux, Android, and iOS/iPhone. Our tools and remote support services cover all major operating systems." },
  { q: "How does remote support work?", a: "After you open a support ticket, our technician will schedule a remote session. You'll receive a secure link to grant temporary access — no technical setup required on your end." },
  { q: "Are your tools free to download?", a: "Most tools are available as free downloads with a quick email registration. Some premium tools require account creation before downloading." },
  { q: "Is my data safe during remote sessions?", a: "Absolutely. All remote sessions use end-to-end encryption. You can see everything the technician does on your screen in real time and can end the session at any moment." },
  { q: "Do you offer business IT support?", a: "Yes. We offer tailored IT support packages for small businesses including network management, endpoint security, and ongoing maintenance plans." },
  { q: "What's your refund policy?", a: "We offer refunds for services not rendered or tools that fail to perform as described. See our full Refund Policy for details." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 text-left font-medium hover:bg-muted/50 transition-colors"
        onClick={() => setOpen(!open)}
        data-testid={`button-faq-${q.slice(0, 20).replace(/\s/g, "-")}`}
      >
        <span>{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />}
      </button>
      {open && <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{a}</div>}
    </div>
  );
}

export default function Landing() {
  const { data: featuredTools } = useListFeaturedDownloads();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-20 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-white/10 text-white border-white/20 hover:bg-white/10">
              Trusted IT Solutions — Portsmouth, Virginia
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Professional IT Support,<br />
              <span className="text-secondary">Available 24x7</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
              From malware removal to remote tech support — Expert IT solutions for individuals and small businesses. Download trusted tools or open a support ticket today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/downloads">
                <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 font-semibold px-8" data-testid="button-hero-downloads">
                  <Download className="w-5 h-5 mr-2" />
                  Browse Free Tools
                </Button>
              </Link>
              <Link href="/support">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent font-semibold px-8" data-testid="button-hero-support">
                  <Headphones className="w-5 h-5 mr-2" />
                  Get Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-border bg-muted/30 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            {["Secure Remote Sessions", "No Subscription Required", "Money-Back Guarantee", "US-Based Support", "All Platforms Supported"].map(item => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive IT solutions designed to protect, restore, and optimize your technology.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group p-6 border border-border rounded-xl hover:border-primary/30 hover:shadow-md transition-all bg-white" data-testid={`card-service-${title.replace(/\s/g, "-")}`}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Excellence24x7?</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              We combine the expertise of a professional IT firm with the personal touch of a local provider.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: "24/7", label: "Support Availability", desc: "Round-the-clock access to help when you need it most" },
              { stat: "100%", label: "Secure Sessions", desc: "All remote sessions use end-to-end encryption" },
              { stat: "5+", label: "Platforms Supported", desc: "Windows, macOS, Linux, Android, and iOS" },
              { stat: "1000+", label: "Issues Resolved", desc: "A proven track record of successful resolutions" },
            ].map(({ stat, label, desc }) => (
              <div key={label} className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
                <div className="text-4xl font-bold text-secondary mb-2">{stat}</div>
                <div className="font-semibold mb-2">{label}</div>
                <div className="text-sm text-white/60">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Supported Platforms</h2>
          <p className="text-muted-foreground text-lg">Our tools and support services cover every major operating system.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-5">
          {platforms.map(({ label, icon: Icon, color }) => (
            <div key={label} className={`flex items-center gap-3 px-6 py-4 rounded-xl border border-border ${color.split(" ")[1]} shadow-sm`}>
              <Icon className={`w-6 h-6 ${color.split(" ")[0]}`} />
              <span className="font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Downloads */}
      {featuredTools && featuredTools.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Featured Downloads</h2>
                <p className="text-muted-foreground">Trusted tools, ready to deploy.</p>
              </div>
              <Link href="/downloads">
                <Button variant="outline" className="hidden sm:flex gap-2" data-testid="button-view-all-downloads">
                  View All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featuredTools.slice(0, 4).map((tool) => (
                <div key={tool.id} className="bg-white border border-border rounded-xl p-5 hover:shadow-md transition-shadow" data-testid={`card-tool-${tool.id}`}>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="text-xs capitalize">{tool.platform}</Badge>
                    <span className="text-xs text-muted-foreground">{tool.fileSize}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{tool.name}</h3>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{tool.description}</p>
                  <Link href="/downloads">
                    <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" data-testid={`button-download-${tool.id}`}>
                      <Download className="w-3 h-3 mr-1" /> Download
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center sm:hidden">
              <Link href="/downloads">
                <Button variant="outline" className="gap-2">View All Downloads <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground text-lg">Real experiences from real customers across Hampton Roads.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map(({ name, location, rating, text }) => (
            <div key={name} className="bg-white border border-border rounded-xl p-6 hover:shadow-md transition-shadow" data-testid={`card-testimonial-${name.replace(/\s/g, "-")}`}>
              <div className="flex mb-3">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{text}"</p>
              <div>
                <div className="font-medium text-sm text-foreground">{name}</div>
                <div className="text-xs text-muted-foreground">{location}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about our services and tools.</p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-primary to-blue-800 text-white rounded-2xl p-12">
            <h2 className="text-3xl font-bold mb-4">Become a Partner</h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Refer clients to Excellence24x7 and earn commissions on every successful engagement. Simple, transparent, rewarding.
            </p>
            <Link href="/partner">
              <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 font-semibold px-8" data-testid="button-become-partner">
                Learn About Partnership <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground text-lg mb-8">Reach out today and let us take care of your technology.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8" data-testid="button-contact-cta">
                Contact Us
              </Button>
            </Link>
            <Link href="/support">
              <Button size="lg" variant="outline" className="px-8" data-testid="button-support-cta">
                Open a Support Ticket
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
