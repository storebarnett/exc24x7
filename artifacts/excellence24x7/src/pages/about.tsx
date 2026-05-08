import { Shield, MapPin, Phone, CheckCircle, Award, Users, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const values = [
  { icon: Shield, title: "Security First", desc: "Every recommendation we make is grounded in security best practices. We never cut corners when it comes to protecting your data." },
  { icon: Award, title: "Transparency", desc: "We explain what we're doing and why in plain language. No jargon, no hidden fees, no surprises on your invoice." },
  { icon: Users, title: "Client-Centered", desc: "You're not a ticket number. We take time to understand your specific situation before recommending any solution." },
  { icon: Clock, title: "Reliability", desc: "When you reach out, we respond. Our 24x7 commitment means you get timely support whenever issues arise." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Excellence24x7</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Independent IT solutions built on trust, expertise, and a genuine commitment to keeping your technology working for you.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Who We Are</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Excellence24x7 is an independent IT solutions provider based in Portsmouth, Virginia. We specialize in helping individuals, families, and small businesses navigate the challenges of modern technology — from fighting malware to optimizing aging hardware.
              </p>
              <p>
                As a freelance-first operation, we maintain the agility to respond quickly and the expertise to handle complex issues. We're not a large corporation with scripts and service tiers — we're a dedicated professional who takes your technology problems personally.
              </p>
              <p>
                Our name reflects our commitment: we pursue excellence in every engagement, and we're available around the clock when technology doesn't cooperate on a convenient schedule.
              </p>
            </div>

            <div className="mt-10 p-6 bg-muted/40 rounded-xl border border-border">
              <h3 className="font-semibold text-foreground mb-4">Our Location</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">Excellence24x7</div>
                    <div>140 City Park Ave</div>
                    <div>Portsmouth, Virginia 23701</div>
                    <div>United States</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a href="tel:7573938481" className="hover:text-primary transition-colors">(757) 393-8481</a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="p-8 bg-primary text-white rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/80 leading-relaxed">
                To make professional-grade IT support accessible and affordable for everyone — not just large enterprises with dedicated IT departments. Whether you're a home user dealing with a virus or a small business needing ongoing support, Excellence24x7 delivers the same level of expertise and care.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: "5+", label: "Years Experience" },
                { stat: "1000+", label: "Issues Resolved" },
                { stat: "5 OS", label: "Platforms Covered" },
                { stat: "24/7", label: "Availability" },
              ].map(({ stat, label }) => (
                <div key={label} className="p-5 border border-border rounded-xl text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{stat}</div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">These principles guide every interaction and every solution we deliver.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white p-6 rounded-xl border border-border hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-foreground mb-4">What We Stand Behind</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {[
            "Transparent pricing with no hidden fees",
            "Secure, encrypted remote sessions",
            "Plain-language explanations — no jargon",
            "Money-back guarantee if we can't help",
            "US-based professional support",
            "Respect for your privacy and data",
            "Follow-up support after every engagement",
            "No upselling unnecessary products",
          ].map(item => (
            <div key={item} className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
              <span className="text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
