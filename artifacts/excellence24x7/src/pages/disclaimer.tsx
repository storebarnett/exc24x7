import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Disclaimer</h1>
          <p className="text-white/70">Last updated: January 1, 2025</p>
        </div>
      </section>
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none text-foreground">
          <h2 className="text-2xl font-bold mb-4">1. General Disclaimer</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">The information and services provided by Excellence24x7 are offered "as is" for general informational and service purposes only. While we make every effort to keep information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of our website, services, or tools.</p>

          <h2 className="text-2xl font-bold mb-4">2. No Guarantee of Results</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">IT problems vary significantly in nature, scope, and complexity. While Excellence24x7 makes every reasonable effort to resolve your technical issues, we cannot guarantee specific outcomes in every case. Results depend on many factors outside our control, including the condition of your hardware, the nature of the infection or fault, and your operating environment.</p>

          <h2 className="text-2xl font-bold mb-4">3. Third-Party Tools and Links</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Our Download Center may include links to third-party software or websites. These third-party tools are independently developed and maintained. Excellence24x7 does not control these external resources and is not responsible for their content, security, or performance. Inclusion in our Download Center does not constitute endorsement by Excellence24x7.</p>

          <h2 className="text-2xl font-bold mb-4">4. Professional Advice</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">The information provided on this website is for general guidance only and should not be construed as professional legal, financial, medical, or technical advice for your specific situation. For complex or business-critical issues, we recommend consulting with a qualified professional in addition to our services.</p>

          <h2 className="text-2xl font-bold mb-4">5. Data Backup Responsibility</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Before any remote support session or use of optimization or repair tools, we strongly recommend that you back up your important data. Excellence24x7 is not responsible for data loss that occurs during service engagements, including but not limited to loss resulting from hardware failure, malware activity, or the use of software tools.</p>

          <h2 className="text-2xl font-bold mb-4">6. Availability</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Excellence24x7 does not guarantee that the website, download portal, or support ticket system will be available at all times without interruption. We reserve the right to perform maintenance and may take services offline temporarily without notice.</p>

          <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">In no event shall Excellence24x7, its owners, or representatives be liable for any indirect, consequential, incidental, or special damages arising from or in connection with your use of our services, website, or software tools. This limitation applies even if Excellence24x7 has been advised of the possibility of such damages.</p>

          <h2 className="text-2xl font-bold mb-4">8. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">For questions about this Disclaimer, contact Excellence24x7 at 140 City Park Ave, Portsmouth, Virginia 23701, or by phone at (757) 393-8481.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
