import { Seo } from "@/components/Seo";

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title="Privacy Policy"
        description="Read the PeptideCalc privacy policy to understand how we handle your data when you use our peptide calculator and website."
        keywords={["peptide calculator privacy policy", "data privacy"]}
        path="/privacy-policy"
      />

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">Privacy Policy</h1>
      <p className="mt-2 text-sm text-black/50">Last updated: July 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-black/80">
        <section>
          <h2 className="text-xl font-bold text-black">1. Information We Collect</h2>
          <p className="mt-2">
            Our peptide calculator runs entirely in your browser — dose, strength, and water
            values you enter are not transmitted to or stored on our servers. If you submit our
            contact form, we collect the name, email, and message you provide solely to respond to
            your inquiry.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">2. Cookies and Analytics</h2>
          <p className="mt-2">
            We may use standard analytics tools to understand aggregate site usage, such as which
            pages are visited. This data is anonymized and is not used to identify individual
            visitors.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">3. Third-Party Links</h2>
          <p className="mt-2">
            Our site may link to third-party resources. We are not responsible for the privacy
            practices of external websites.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">4. Data Security</h2>
          <p className="mt-2">
            We take reasonable measures to protect any information submitted through our contact
            form, but no method of transmission over the internet is completely secure.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">5. Changes to This Policy</h2>
          <p className="mt-2">
            We may update this privacy policy from time to time. Continued use of the site after
            changes constitutes acceptance of the updated policy.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">6. Contact</h2>
          <p className="mt-2">
            Questions about this policy can be sent through our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
