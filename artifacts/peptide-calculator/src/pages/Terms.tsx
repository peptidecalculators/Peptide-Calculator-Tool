import { Seo } from "@/components/Seo";

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title="Terms & Conditions"
        description="Read the terms and conditions for using the PeptideCalc peptide reconstitution and dosing calculator."
        keywords={["peptide calculator terms", "terms of service", "terms and conditions"]}
        path="/terms"
      />

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-black/50">Last updated: July 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-black/80">
        <section>
          <h2 className="text-xl font-bold text-black">1. Acceptance of Terms</h2>
          <p className="mt-2">
            By accessing or using this website, you agree to be bound by these Terms &amp;
            Conditions. If you do not agree, please discontinue use of the site.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">2. Research and Educational Use Only</h2>
          <p className="mt-2">
            All content on this site — including the peptide calculator, product references, and
            blog articles — is provided strictly for research and educational purposes. Nothing on
            this site constitutes medical advice, and no products discussed are intended for human
            or veterinary use.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">3. No Warranty</h2>
          <p className="mt-2">
            While we strive for calculation accuracy, the calculator and its outputs are provided
            "as is" without warranty of any kind. Always independently verify calculations before
            relying on them.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">4. Limitation of Liability</h2>
          <p className="mt-2">
            We are not liable for any damages arising from the use of, or inability to use, this
            website or its content.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">5. Intellectual Property</h2>
          <p className="mt-2">
            All content, branding, and design on this site are owned by PeptideCalc unless
            otherwise noted, and may not be reproduced without permission.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">6. Changes to These Terms</h2>
          <p className="mt-2">
            We may revise these terms at any time. Continued use of the site after changes are
            posted constitutes acceptance of the revised terms.
          </p>
        </section>
      </div>
    </div>
  );
}
