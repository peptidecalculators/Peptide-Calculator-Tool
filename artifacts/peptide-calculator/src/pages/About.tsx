import { Link } from "wouter";
import { Seo } from "@/components/Seo";

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title="About Us"
        description="Learn about PeptideCalc, a free peptide reconstitution and dosing calculator built to help researchers work quickly and accurately."
        keywords={["about peptide calculator", "peptide research tool", "reconstitution calculator"]}
        path="/about"
      />

      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">About Us</h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-black/80">
        <p>
          PeptideCalc was built to solve a simple problem: peptide reconstitution math is easy to
          get wrong, and getting it wrong wastes both time and research material.
        </p>
        <p>
          Our free peptide calculator lets researchers instantly convert a target dose, vial
          strength, and reconstitution water volume into a precise concentration, draw volume, and
          syringe unit reading — visualized on an accurate syringe graphic.
        </p>
        <p>
          Alongside the calculator, we publish practical guides on reconstitution technique,
          storage, syringe reading, and research overviews of commonly studied peptides, so
          researchers have a single place to reference both the math and the background.
        </p>
        <p>
          Everything on this site is intended for research and educational purposes only. We do
          not sell peptides, and nothing here should be interpreted as medical advice.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-black/10 bg-[#f7f8fb] p-6 text-center">
        <h2 className="text-lg font-bold text-black">Questions or feedback?</h2>
        <p className="mt-2 text-sm text-black/60">We'd love to hear from you.</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
