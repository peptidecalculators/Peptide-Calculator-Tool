import { Seo } from "@/components/Seo";

export default function Dmca() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title="DMCA Policy"
        description="PeptideCalc's DMCA policy explaining how to submit a copyright infringement notice."
        keywords={["DMCA policy", "copyright notice", "peptide calculator DMCA"]}
        path="/dmca"
      />

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">DMCA Policy</h1>
      <p className="mt-2 text-sm text-black/50">Last updated: July 2026</p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-black/80">
        <section>
          <h2 className="text-xl font-bold text-black">1. Copyright Complaints</h2>
          <p className="mt-2">
            We respect the intellectual property rights of others and expect our users to do the
            same. If you believe content on this site infringes your copyright, you may submit a
            notice under the Digital Millennium Copyright Act (DMCA).
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">2. What to Include in Your Notice</h2>
          <p className="mt-2">
            A valid DMCA notice should include: (a) identification of the copyrighted work claimed
            to be infringed, (b) identification of the material you claim is infringing and its
            location on our site, (c) your contact information, (d) a statement that you have a
            good-faith belief the use is unauthorized, and (e) a statement, under penalty of
            perjury, that the information in your notice is accurate.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">3. How to Submit a Notice</h2>
          <p className="mt-2">
            Please send your DMCA notice through our Contact page. We will review all valid
            notices and take appropriate action, which may include removing or disabling access to
            the reported material.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-black">4. Counter-Notification</h2>
          <p className="mt-2">
            If you believe material was removed in error, you may submit a counter-notification
            through the same Contact page, including the information required under the DMCA.
          </p>
        </section>
      </div>
    </div>
  );
}
