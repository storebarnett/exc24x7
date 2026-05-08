import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function License() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Software License Agreement</h1>
          <p className="text-white/70">Last updated: January 1, 2025</p>
        </div>
      </section>
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none text-foreground">
          <h2 className="text-2xl font-bold mb-4">1. Grant of License</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Excellence24x7 grants you a limited, non-exclusive, non-transferable, revocable license to download and use the software tools made available through our Download Center solely for your personal or internal business purposes, subject to the terms of this Agreement.</p>

          <h2 className="text-2xl font-bold mb-4">2. Restrictions</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">You may not:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2 leading-relaxed">
            <li>Copy, redistribute, or sublicense software tools to third parties</li>
            <li>Reverse engineer, decompile, or disassemble software tools (where prohibited by law)</li>
            <li>Remove or alter any proprietary notices, labels, or marks</li>
            <li>Use software tools for any unlawful purpose</li>
            <li>Use software tools to bypass security measures or harm other systems</li>
            <li>Resell or commercially distribute tools without explicit written authorization</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. Third-Party Software</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">Some tools available in our Download Center are created and licensed by third-party developers. Use of such tools is subject to those developers' license agreements. Excellence24x7 acts only as a facilitator and is not a party to those license agreements. You should review the applicable third-party license before use.</p>

          <h2 className="text-2xl font-bold mb-4">4. Ownership</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">All software tools, documentation, and materials provided by Excellence24x7 are owned by or licensed to Excellence24x7. This Agreement does not transfer any ownership rights to you. All rights not expressly granted are reserved by Excellence24x7.</p>

          <h2 className="text-2xl font-bold mb-4">5. Disclaimer of Warranties</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">SOFTWARE TOOLS ARE PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. EXCELLENCE24X7 DOES NOT WARRANT THAT TOOLS WILL MEET YOUR REQUIREMENTS OR OPERATE WITHOUT INTERRUPTION OR ERROR.</p>

          <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">IN NO EVENT SHALL EXCELLENCE24X7 BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF SOFTWARE TOOLS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>

          <h2 className="text-2xl font-bold mb-4">7. Termination</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">This license is effective until terminated. It will terminate automatically if you fail to comply with any term of this Agreement. Upon termination, you must cease all use of the software tools and destroy all copies in your possession.</p>

          <h2 className="text-2xl font-bold mb-4">8. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">For licensing questions, contact Excellence24x7 at 140 City Park Ave, Portsmouth, Virginia 23701, or by phone at (757) 393-8481.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
