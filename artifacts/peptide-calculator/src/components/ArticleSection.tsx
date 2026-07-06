import articleImage from "@/assets/peptide-dosage-article.webp";

export function ArticleSection() {
  return (
    <section className="py-16 bg-white" data-testid="section-article">
      <div className="mx-auto max-w-3xl px-4">
        <article>
          <header className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-black leading-tight">
              Peptide Calculator Accurate & Made Simple: Dosage, Reconstitution &amp; Syringe
              Units
            </h2>
            <p className="mt-4 text-base text-black/70 leading-relaxed">
              Avoid reconstitution mistakes: enter vial size, water, and target dose to get the
              exact syringe units to draw. Free, no sign-up required.
            </p>
          </header>

          <img
            src={articleImage}
            alt="Innovation in biotech — peptide calculators explained, lab research and molecular science"
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-2xl border border-black/10 mb-8"
          />

          <div className="prose-content space-y-6 text-sm md:text-base text-black/75 leading-relaxed">
            <p>
              This Peptide Calculator tool streamlines the process of determining the exact
              amount of liquid needed when mixing research peptides, such as BPC-157, TB-500, or
              Tirzepatide, with bacteriostatic water. It conveniently converts your dosage into
              syringe units. Rather than performing manual calculations each time you prepare a
              dose, input three values (vial size, water volume, and desired dose), and receive a
              precise, error-free result in seconds.
            </p>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">Common Mistakes to Avoid</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Adding the wrong water volume directly changes concentration and throws off
                  every future dose from that vial.
                </li>
                <li>
                  Confusing mg and mcg — a misplaced decimal point can mean a 1,000x dosing error.
                </li>
                <li>
                  Misreading syringe markings — using a 100-unit syringe for a dose meant to be
                  read on a 30-unit syringe reduces precision.
                </li>
                <li>
                  Mixing two peptides without separating their concentrations requires
                  calculating each compound independently first.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">How Peptide Reconstitution Works</h3>
              <p>
                Reconstitution means turning a peptide from its raw powder form into a usable
                liquid by adding a diluent (a liquid mixer). Peptides are shipped as lyophilized
                powder, a freeze-dried form that's stable at room or fridge temperature but
                unusable until it's dissolved.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-black mb-2">What Reconstitution Means</h4>
              <p>
                When you add liquid to lyophilized powder, the peptide dissolves and creates a
                solution with a specific concentration, meaning a fixed amount of peptide (in mg
                or mcg) per milliliter of liquid. This concentration is what determines how much
                liquid equals one dose.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-black mb-2">
                Bacteriostatic Water vs. Sterile Water
              </h4>
              <p>Both are used to reconstitute peptides, but they're not identical:</p>
              <ul className="list-disc pl-5 space-y-2 mt-2">
                <li>
                  Bacteriostatic water (BAC water) contains a small amount of benzyl alcohol,
                  which inhibits bacterial growth. This allows a reconstituted vial to be used
                  over multiple sessions without contamination risk building up as quickly.
                </li>
                <li>
                  Sterile water contains no preservative. It's typically used only when a peptide
                  will be used immediately or when benzyl alcohol needs to be avoided for
                  sensitivity reasons.
                </li>
              </ul>
              <p className="mt-2">
                For multi-dose vials, bacteriostatic water is the standard choice.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-black mb-2">The Basic Reconstitution Formula</h4>
              <p>The core formula behind every peptide calculator is simple:</p>
              <p className="rounded-xl bg-[#f7f8fb] p-4 font-mono text-sm mt-2">
                Concentration (mg/mL) = Total Peptide in Vial (mg) ÷ Water Added (mL)
              </p>
              <p className="mt-2">
                For example, if a vial contains 5mg of peptide and you add 2mL of bacteriostatic
                water, your concentration is 2.5mg/mL. From there, dose volume is calculated as:
              </p>
              <p className="rounded-xl bg-[#f7f8fb] p-4 font-mono text-sm mt-2">
                Dose Volume (mL) = Desired Dose (mg) ÷ Concentration (mg/mL)
              </p>
              <p className="mt-2">
                It is the exact math a peptide calculator automates for you.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">
                Understanding the Units — mg, mcg, mL, and IU
              </h3>
              <p>
                Unit confusion is one of the biggest causes of dosing errors, since peptides are
                often dosed in micrograms while vials are labeled in milligrams.
              </p>
              <h4 className="text-lg font-bold text-black mt-4 mb-2">mg to mcg Conversion</h4>
              <p>
                1 milligram (mg) = 1,000 micrograms (mcg). Many peptide protocols call for doses
                in the 100–500mcg range, which is a fraction of a milligram, so converting matters
                correctly.
              </p>
              <h4 className="text-lg font-bold text-black mt-4 mb-2">What Does IU Mean for Peptides?</h4>
              <p>
                IU (International Units) is a measurement based on biological activity rather
                than weight, commonly used for compounds like growth hormone. It doesn't convert
                to mg using a fixed ratio; the conversion depends on the specific compound's
                potency, so IU-based products typically come with their own conversion reference.
              </p>
              <h4 className="text-lg font-bold text-black mt-4 mb-2">Reading a U-100 Insulin Syringe</h4>
              <p>
                Most peptide doses are drawn using an insulin syringe marked in units, not mL. A
                U-100 syringe is calibrated so that 100 units = 1mL. Syringes commonly come in
                three sizes:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-2">
                <li>U-100 (1mL / 100-unit) — for larger volume doses</li>
                <li>50-unit (0.5mL) — for mid-range doses, easier to read precisely</li>
                <li>30-unit (0.3mL) — for very small, precise microdoses</li>
              </ul>
              <p className="mt-2">
                Choosing the right syringe size for your dose volume improves accuracy
                significantly.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">
                Step-by-Step: How to Use the Calculator
              </h3>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Enter Vial Size (mg) — the total peptide content printed on the vial label.</li>
                <li>Enter Bacteriostatic Water Volume — how much liquid you plan to add.</li>
                <li>
                  Enter Desired Dose — the amount you intend to take per injection (mg or mcg).
                </li>
                <li>
                  Read Your Result — the calculator converts this into the exact syringe unit
                  mark to draw to.
                </li>
              </ol>
              <p className="mt-2">Removes manual math entirely and reduces the chance of a measurement error.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">
                Dosage &amp; Mixing Reference by Peptide
              </h3>
              <p>
                Every peptide has a different typical vial size and research protocol, which
                changes the ideal water volume for reconstitution. Below is a general reference
                for how each is commonly handled — always verify specifics against current
                research literature or your practitioner's guidance.
              </p>

              <div className="mt-4 space-y-4">
                <div>
                  <h4 className="text-base font-bold text-black">BPC-157</h4>
                  <p>
                    Typically supplied in small vial sizes (commonly under 5mg), often mixed with
                    a modest water volume to allow for small, precise unit doses on a 30-unit
                    syringe.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">TB-500</h4>
                  <p>
                    Often reconstituted similarly to BPC-157, and sometimes combined with it in a
                    blended vial, which requires calculating each peptide's concentration
                    separately before combining doses.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">CJC-1295 / Ipamorelin</h4>
                  <p>
                    Frequently used together in a blend. Because both peptides may be in the same
                    vial at different mg strengths, calculating each one's individual
                    concentration is essential before determining a combined dose.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">GHK-Cu</h4>
                  <p>
                    Typically comes in higher mg vial sizes, since it's often researched at higher
                    unit doses compared to smaller repair peptides.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">MOTS-C</h4>
                  <p>
                    Usually handled with the same reconstitution logic as other small-vial
                    peptides — water volume chosen based on how small a target unit dose needs to
                    be.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">GLP-1 &amp; Weight-Loss Peptides</h4>
                  <p>
                    GLP-1 compounds are dosed differently from smaller research peptides, often
                    measured in milligrams rather than micrograms, and increased gradually over a
                    titration schedule.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">Tirzepatide</h4>
                  <p>
                    Reconstitution follows the same mg ÷ mL formula, but doses are typically
                    higher (measured in whole or fractional mg) compared to smaller peptides.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">Retatrutide</h4>
                  <p>
                    Similar dosing logic to tirzepatide — vial strength and water volume are
                    chosen based on the target starting dose and planned titration increases.
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">
                    Semaglutide (Ozempic®, Wegovy®)
                  </h4>
                  <p>
                    People researching compounded semaglutide often look for a mg-to-unit
                    conversion similar to other GLP-1s. (Ozempic® and Wegovy® are registered
                    trademarks of Novo Nordisk, referenced here only for search context — this
                    article is not affiliated with or endorsed by the brand.)
                  </p>
                </div>
                <div>
                  <h4 className="text-base font-bold text-black">NAD+</h4>
                  <p>
                    Reconstituted using the same core formula, though NAD+ vials often use larger
                    water volumes due to higher total mg content per vial.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black mb-3">Frequently Asked Questions</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-black">
                    What is a peptide reconstitution calculator?
                  </p>
                  <p>
                    It's a tool that converts your vial size, water volume, and desired dose into
                    the exact liquid amount (in mL or syringe units) needed for a single
                    injection.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    How much bacteriostatic water should I add?
                  </p>
                  <p>
                    This depends on the total mg in the vial and how small you want each unit
                    dose to be. More water creates a more dilute solution, useful for smaller,
                    precise doses; less water creates a more concentrated one.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">How long does a mixed peptide last?</p>
                  <p>
                    Once reconstituted with bacteriostatic water, most peptides remain stable for
                    a limited window when refrigerated. Always check the specific peptide's
                    guidance, as stability varies by compound.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">Is this calculator free to use?</p>
                  <p>Yes, no signup is required to calculate your dose.</p>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    What does reconstitution mean for peptides?
                  </p>
                  <p>
                    Reconstitution means mixing peptide powder with a liquid (usually
                    bacteriostatic water) to turn it into an injectable solution.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">What is bacteriostatic water?</p>
                  <p>
                    It's sterile water with a tiny amount of benzyl alcohol added, which prevents
                    bacterial growth. This lets you use the same vial for multiple doses safely.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    Can I use sterile water or saline instead?
                  </p>
                  <p>
                    Sterile water works for single, immediate-use doses. Saline isn't recommended
                    for reconstitution since it can affect peptide stability. For multi-dose
                    vials, bacteriostatic water is the standard choice.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    Why does adding more water change the units I draw?
                  </p>
                  <p>
                    Because units are based on volume, not just peptide amount, adding more water
                    lowers concentration, so you need to draw a larger volume to get the same
                    dose — meaning more units on the syringe.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">How many units should I draw?</p>
                  <p>
                    This is calculated as: (Desired dose ÷ Concentration) × 100. The simplest way
                    is to enter your numbers in the calculator to get the exact unit mark.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">How do I convert between mcg and mg?</p>
                  <p>
                    1 mg = 1,000 mcg. To convert mg to mcg, multiply by 1,000. To convert mcg to
                    mg, divide by 1,000.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">What size insulin syringe should I use?</p>
                  <ul className="list-disc pl-5 space-y-1 mt-1">
                    <li>Small doses → 30-unit syringe (most precise)</li>
                    <li>Medium doses → 50-unit syringe</li>
                    <li>Larger doses → 100-unit syringe</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    What if my dose is not a whole number of units?
                  </p>
                  <p>
                    Round to the nearest measurable line on your syringe. If it's a large
                    rounding gap, consider adjusting your water volume so future doses land on
                    cleaner unit numbers.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-black">Is this calculator medical advice?</p>
                  <p>
                    No. It's a math tool for research and educational purposes only, not a
                    substitute for professional medical guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
