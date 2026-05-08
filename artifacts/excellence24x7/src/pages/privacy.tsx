import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-white/70">Last updated: January 1, 2025</p>
        </div>
      </section>
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none text-foreground">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">We collect information you provide directly to us and information collected automatically when you use our services:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li><strong>Account Information:</strong> Name, email address, and password when you create an account</li>
            <li><strong>Contact Information:</strong> Name, email, subject, and message when you submit a contact form</li>
            <li><strong>Support Tickets:</strong> Issue descriptions, device information, and correspondence during support sessions</li>
            <li><strong>Download Records:</strong> Email address provided when requesting tool downloads</li>
            <li><strong>Usage Data:</strong> IP address, browser type, pages visited, and time spent on our website</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">We use the information we collect to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>Provide, maintain, and improve our services</li>
            <li>Respond to your support tickets and contact inquiries</li>
            <li>Send important service-related communications</li>
            <li>Monitor and prevent fraudulent or abusive activity</li>
            <li>Analyze usage trends to improve user experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. Information Sharing</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist in operating our website and services, subject to confidentiality agreements. We may also disclose information when required by law or to protect our rights.</p>

          <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">We implement industry-standard security measures to protect your personal information, including encrypted storage of passwords, HTTPS encryption for data in transit, and httpOnly session cookies. No method of transmission over the internet is 100% secure, however we take reasonable precautions to protect your data.</p>

          <h2 className="text-2xl font-bold mb-4">5. Cookies</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">We use essential session cookies to maintain your logged-in state. These cookies are httpOnly (not accessible to JavaScript) and expire after 7 days. We do not use tracking cookies or third-party advertising cookies. You may disable cookies in your browser, but this may affect your ability to use authenticated features.</p>

          <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">We retain your personal information for as long as your account is active or as needed to provide services. Support ticket records are retained for up to 2 years. Download request records are retained for 1 year. You may request deletion of your data by contacting us.</p>

          <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">You have the right to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your account and associated data</li>
            <li>Opt out of non-essential communications</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">8. Children's Privacy</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.</p>

          <h2 className="text-2xl font-bold mb-4">9. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">For privacy concerns or data requests, contact Excellence24x7 at 140 City Park Ave, Portsmouth, Virginia 23701, or by phone at (757) 393-8481.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
