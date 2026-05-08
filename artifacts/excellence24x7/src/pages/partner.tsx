import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DollarSign, Users, BarChart3, Handshake, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useSubmitContact } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().default("Partnership Inquiry"),
  message: z.string().min(20, "Please tell us about your business and how you'd like to partner"),
});

type FormData = z.infer<typeof schema>;

const benefits = [
  { icon: DollarSign, title: "Referral Commissions", desc: "Earn a competitive commission on every client you refer who completes a service engagement." },
  { icon: Users, title: "Co-Marketing Support", desc: "We'll promote your business to our client base when it's a fit, creating mutual referral opportunities." },
  { icon: BarChart3, title: "Partner Dashboard", desc: "Track your referrals, commissions, and client status in your partner account (coming soon)." },
  { icon: Handshake, title: "Dedicated Support", desc: "Partners get priority response times and a direct contact at Excellence24x7." },
];

export default function Partner() {
  const [submitted, setSubmitted] = useState(false);
  const submitContact = useSubmitContact();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "Partnership Inquiry", message: "" },
  });

  const onSubmit = (data: FormData) => {
    submitContact.mutate({ data }, { onSuccess: () => setSubmitted(true) });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Become a Partner</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Refer clients to Excellence24x7 and earn commissions on every successful engagement. Let's grow together.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Partner With Us?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Our partner program is simple, transparent, and built for long-term mutual benefit.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 border border-border rounded-xl hover:shadow-md transition-shadow bg-white">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="p-8 bg-muted/30 rounded-2xl border border-border mb-16">
          <h3 className="text-xl font-bold text-foreground mb-6">Who Makes a Great Partner?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Computer repair shops and technicians",
              "Managed service providers (MSPs)",
              "Insurance or warranty companies",
              "Electronics retailers",
              "Real estate agents and property managers",
              "Small business consultants",
              "Web designers and developers",
              "Home automation and smart home installers",
            ].map(item => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Submit a Partnership Inquiry</h2>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="text-partner-success">
                <CheckCircle className="w-16 h-16 text-green-500 mb-6" />
                <h3 className="text-xl font-bold text-foreground mb-3">Inquiry Received!</h3>
                <p className="text-muted-foreground">We'll review your inquiry and reach out within 2-3 business days.</p>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name / Business Name</FormLabel>
                      <FormControl><Input placeholder="Jane Doe / Doe Tech Solutions" data-testid="input-partner-name" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Email</FormLabel>
                      <FormControl><Input type="email" placeholder="jane@mybusiness.com" data-testid="input-partner-email" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tell Us About Your Business</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe your business, the clients you serve, and how you'd like to partner with Excellence24x7..." rows={5} data-testid="input-partner-message" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground" disabled={submitContact.isPending} data-testid="button-submit-partner">
                    {submitContact.isPending ? "Submitting..." : "Submit Inquiry"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
          <div className="p-8 bg-primary text-white rounded-2xl h-fit">
            <h3 className="text-xl font-bold mb-4">Partnership FAQ</h3>
            <div className="space-y-5 text-sm text-white/80">
              {[
                { q: "How are commissions paid?", a: "Commissions are paid monthly via your preferred method after the referred client's service is completed and payment is received." },
                { q: "Is there a cost to join?", a: "No. Joining the Excellence24x7 partner program is completely free. There are no monthly fees or minimum referral requirements." },
                { q: "How do I track my referrals?", a: "Currently referrals are tracked manually and reported monthly. A partner dashboard is planned for future release." },
                { q: "What commission rate do partners earn?", a: "Commission rates vary by service type and referral volume. We'll discuss specifics during your onboarding conversation." },
              ].map(({ q, a }) => (
                <div key={q}>
                  <div className="font-semibold text-white mb-1">{q}</div>
                  <div>{a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
