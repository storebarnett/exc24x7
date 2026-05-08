import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Refund() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Refund Policy</h1>
          <p className="text-white/70">Last updated: January 1, 2025</p>
        </div>
      </section>
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none text-foreground">
          <div className="p-6 bg-green-50 border border-green-100 rounded-xl mb-10">
            <h3 className="text-lg font-bold text-green-800 mb-2">Our Commitment</h3>
            <p className="text-green-700 leading-relaxed">We stand behind the quality of our work. If we are unable to resolve your issue or if our service does not meet the standard described, we will offer a full refund for that service.</p>
          </div>

          <h2 className="text-2xl font-bold mb-4">1. Service Refunds</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">You are eligible for a full refund of service fees under the following conditions:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>The specific issue described in your support ticket was not resolved</li>
            <li>The technician was unable to complete the session due to technical limitations</li>
            <li>You cancel the service appointment before the session begins</li>
            <li>Excellence24x7 cancels or fails to fulfill a scheduled service engagement</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">2. Non-Refundable Situations</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">Refunds are not available in the following situations:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>The issue was successfully resolved and the session was completed</li>
            <li>You declined to follow the technician's recommendations during an active session</li>
            <li>The issue recurred due to your actions after a completed service engagement</li>
            <li>Hardware failure beyond the scope of software-based support</li>
            <li>Free tool downloads (there is no charge for downloads)</li>
            <li>Requests made more than 30 days after the service date</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. How to Request a Refund</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">To request a refund:</p>
          <ol className="list-decimal list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>Open a support ticket with "Refund Request" as the subject</li>
            <li>Include your original ticket number, service date, and reason for the request</li>
            <li>We will review your request within 3 business days</li>
            <li>Approved refunds will be processed within 5-10 business days</li>
          </ol>

          <h2 className="text-2xl font-bold mb-4">4. Refund Method</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Refunds will be returned via the original payment method used at the time of service. Processing times may vary depending on your financial institution.</p>

          <h2 className="text-2xl font-bold mb-4">5. Dispute Resolution</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">If you are not satisfied with our response to a refund request, we encourage you to contact us directly at (757) 393-8481 to discuss your concern. We aim to resolve all disputes fairly and promptly.</p>

          <h2 className="text-2xl font-bold mb-4">6. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">For refund requests, contact Excellence24x7 at 140 City Park Ave, Portsmouth, Virginia 23701, or by phone at (757) 393-8481.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
