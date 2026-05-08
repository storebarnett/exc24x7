import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-white/70">Last updated: January 1, 2025</p>
        </div>
      </section>
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none text-foreground">
          <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">By accessing or using the services, tools, or website provided by Excellence24x7, you agree to be bound by these Terms and Conditions. If you do not agree, you may not use our services. These terms apply to all visitors, users, and others who access or use the service.</p>

          <h2 className="text-2xl font-bold mb-4">2. Services Description</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Excellence24x7 provides independent IT support services including but not limited to: malware and virus removal, operating system repair, device optimization, remote technical support, privacy and security consulting, and parental control setup. Services may be rendered remotely or through the download of third-party software tools.</p>

          <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">When you create an account with Excellence24x7, you must provide accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>

          <h2 className="text-2xl font-bold mb-4">4. Acceptable Use</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">You agree not to use our services to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>Violate any applicable federal, state, or local laws or regulations</li>
            <li>Transmit malicious code, viruses, or any other harmful software</li>
            <li>Infringe on the intellectual property rights of Excellence24x7 or third parties</li>
            <li>Engage in fraudulent, abusive, or misleading conduct</li>
            <li>Attempt to gain unauthorized access to systems or networks</li>
            <li>Harass, threaten, or harm other users or our staff</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">5. Remote Access Sessions</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">When you authorize a remote support session, you grant Excellence24x7 temporary and limited access to your device solely for the purpose of providing requested technical assistance. All remote sessions are conducted with your knowledge and real-time visibility. You may terminate any session at any time.</p>

          <h2 className="text-2xl font-bold mb-4">6. Third-Party Tools</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Some tools available in our Download Center are created by third parties. Excellence24x7 does not warrant, endorse, or assume responsibility for third-party software. Use of third-party tools is subject to those tools' respective license agreements and terms of use.</p>

          <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Excellence24x7 shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, our services. Our total liability shall not exceed the amount paid by you for the specific service giving rise to the claim in the thirty (30) days prior to the incident.</p>

          <h2 className="text-2xl font-bold mb-4">8. Changes to Terms</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated revision date. Continued use of our services after changes constitutes your acceptance of the updated terms.</p>

          <h2 className="text-2xl font-bold mb-4">9. Governing Law</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">These Terms shall be governed by and construed in accordance with the laws of the Commonwealth of Virginia, without regard to its conflict of law provisions. Any disputes shall be resolved in the appropriate courts located in Portsmouth, Virginia.</p>

          <h2 className="text-2xl font-bold mb-4">10. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">For questions about these Terms, contact Excellence24x7 at 140 City Park Ave, Portsmouth, Virginia 23701, or by phone at (757) 393-8481.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
