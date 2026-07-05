import drReviewer from "@/assets/dr-reviewer.webp";

export function AuthorBio() {
  return (
    <section className="py-16" data-testid="section-author-bio">
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-2xl border border-black/10 bg-white p-6 md:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <img
            src={drReviewer}
            alt="Dr. Richard Hensley, MD, medical content reviewer"
            width={128}
            height={128}
            loading="lazy"
            decoding="async"
            className="h-28 w-28 rounded-full object-cover border border-black/10 flex-shrink-0"
          />
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#7c8ecf]">
              Medically Reviewed By
            </p>
            <h3 className="mt-1 text-lg font-bold text-black">Dr. Richard Hensley, MD</h3>
            <p className="text-sm text-black/50">
              Internal Medicine Physician &amp; Research Consultant, United States
            </p>
            <p className="mt-3 text-sm text-black/70 leading-relaxed">
              Dr. Hensley has over 20 years of clinical and laboratory research experience and
              regularly consults on peptide reconstitution protocols for research teams. He
              reviewed the formulas and guidance on this site for accuracy and recommends
              PeptideCalc as a reliable, easy-to-use reference tool for researchers who need
              precise dosing math without manual calculation errors.
            </p>
            <p className="mt-3 text-xs text-black/40">
              Content on this site is for research and educational purposes only and does not
              constitute medical advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
