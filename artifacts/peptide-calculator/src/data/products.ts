import bpc157Image from "@/assets/bpc-157.webp";
import ghkCuImage from "@/assets/ghk-cu.webp";
import ipamorelinImage from "@/assets/ipamorelin.webp";
import tirzepatideImage from "@/assets/tirzepatide.webp";

export interface Product {
  slug: string;
  name: string;
  category: string;
  strengths: string[];
  description: string;
  details: string;
  image?: string;
  imageAlt?: string;
}

export const products: Product[] = [
  {
    slug: "bpc-157",
    name: "BPC-157",
    category: "Recovery & Repair",
    strengths: ["5mg", "10mg"],
    description:
      "A pentadecapeptide widely studied for its role in tissue repair, gut healing, and recovery support research.",
    details:
      "BPC-157 (Body Protection Compound-157) is a synthetic pentadecapeptide derived from a protective protein found in human gastric juice. It is one of the most widely studied research peptides for soft-tissue, tendon, ligament, and gastrointestinal healing models. Preclinical research has explored BPC-157's interaction with the growth hormone receptor pathway, its effects on angiogenesis (new blood vessel formation), and its influence on nitric oxide signaling, which together may support faster recovery in animal injury models. Researchers frequently reference BPC-157 alongside TB-500 in stacked recovery protocols. In the research setting, BPC-157 typically arrives as a lyophilized (freeze-dried) powder in 5mg or 10mg vials that must be reconstituted with bacteriostatic water before use. Because the peptide is dosed in small microgram amounts, precise reconstitution math is essential — use the peptide calculator above to determine the correct draw volume and syringe unit reading for your specific vial strength and desired research dose. Store reconstituted BPC-157 refrigerated and shielded from light to help preserve peptide stability between uses.",
    image: bpc157Image,
    imageAlt: "BPC-157 peptide vial 5mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "tb-500",
    name: "TB-500",
    category: "Recovery & Repair",
    strengths: ["5mg", "10mg"],
    description:
      "A synthetic fragment of Thymosin Beta-4 studied for its role in cell migration and tissue regeneration research.",
    details:
      "TB-500 is a synthetic version of a naturally occurring peptide fragment derived from Thymosin Beta-4, a protein found in nearly all human and animal cells. Research models suggest TB-500 may influence actin regulation, a mechanism tied to cell migration, which is a key step in wound healing and tissue regeneration studies. TB-500 is frequently paired with BPC-157 in stacked recovery research because the two peptides are believed to act on complementary healing pathways. Vials are supplied as a lyophilized powder and require reconstitution with bacteriostatic water — use the reconstitution calculator above to confirm the correct concentration and draw volume before drawing up a research dose. Because TB-500 has a longer research half-life than many other peptides, study protocols often use less frequent dosing intervals; always calculate your specific vial strength and volume rather than relying on generic dosing charts.",
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    category: "Metabolic",
    strengths: ["10mg"],
    description:
      "A mitochondrial-derived peptide studied for its influence on metabolic regulation and cellular energy research.",
    details:
      "MOTS-c (Mitochondrial Open Reading Frame of the 12S rRNA Type-c) is a peptide encoded within mitochondrial DNA rather than nuclear DNA, making it unique among commonly studied research peptides. Research spans metabolic health, exercise mimicry, insulin sensitivity, and mitochondrial-nuclear communication under conditions of cellular stress. Because MOTS-c research doses are typically calculated in small microgram increments relative to vial strength, precise dosing matters significantly — our calculator helps researchers avoid reconstitution errors that could skew study results. Reconstitute with bacteriostatic water, gently swirl until fully dissolved, and store refrigerated between draws.",
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    category: "Growth & Anti-Aging",
    strengths: ["2mg", "5mg"],
    description:
      "A growth-hormone releasing hormone analogue studied for its extended half-life in research models.",
    details:
      "CJC-1295 is a synthetic analogue of growth-hormone releasing hormone (GHRH) modified for a significantly extended half-life compared to native GHRH. This makes it a common reference compound in longevity and growth-hormone axis research. It is often studied alongside Ipamorelin in combination protocols, since the two are believed to act on complementary receptor pathways. CJC-1295 requires careful reconstitution math — enter your vial strength and water volume above to calculate the exact draw volume and syringe unit reading needed for a given research dose.",
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Growth & Anti-Aging",
    strengths: ["2mg", "5mg"],
    description:
      "A selective growth hormone secretagogue studied for its targeted mechanism with minimal off-target research effects.",
    details:
      "Ipamorelin is a pentapeptide classified as a growth hormone secretagogue, selected in research for its comparatively targeted mechanism of action with minimal impact on cortisol and other off-target hormone pathways in early studies. It is commonly stacked with CJC-1295 in combination research protocols exploring the growth-hormone axis. Ipamorelin is supplied as a lyophilized powder and must be reconstituted with bacteriostatic water prior to use — use the calculator to match your vial strength with your preferred water volume, then confirm the resulting concentration and syringe units before drawing a research dose. Store reconstituted vials refrigerated and use within the standard research window for peptide stability.",
    image: ipamorelinImage,
    imageAlt: "Ipamorelin peptide vial 10mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    category: "Metabolic",
    strengths: ["5mg", "10mg"],
    description:
      "A GLP-1 receptor agonist studied extensively in metabolic and appetite-regulation research.",
    details:
      "Semaglutide is a GLP-1 (glucagon-like peptide-1) receptor agonist that has been extensively studied in metabolic, glycemic, and appetite-regulation research models. Its long research half-life allows for less frequent dosing intervals compared to earlier-generation GLP-1 compounds. Because Semaglutide research protocols require precise micro-dosing — often fractions of a milligram — our calculator supports custom dose entry down to fractions of a milligram to help researchers avoid rounding errors. Reconstitute strictly according to your study protocol's water volume and store refrigerated between draws.",
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    category: "Metabolic",
    strengths: ["10mg", "15mg", "20mg"],
    description:
      "A dual GIP/GLP-1 receptor agonist studied for its role in metabolic and glycemic research models.",
    details:
      "Tirzepatide is a dual GIP (glucose-dependent insulinotropic polypeptide) and GLP-1 receptor agonist, studied for its combined action on two distinct metabolic pathways rather than one. This dual mechanism is a key point of interest in current metabolic and glycemic research, distinguishing it from single-pathway GLP-1 compounds like Semaglutide. Tirzepatide vials often come in higher strengths — 10mg, 15mg, or 20mg — so accurate reconstitution math is critical to avoid concentration errors. Select a preset above or enter your custom vial strength to calculate accurate syringe units and draw volume for your specific research protocol.",
    image: tirzepatideImage,
    imageAlt: "Tirzepatide peptide vial 10mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Skin & Rejuvenation",
    strengths: ["50mg"],
    description:
      "A copper peptide complex studied for skin, hair, and tissue remodeling research applications.",
    details:
      "GHK-Cu is a naturally occurring copper complex of the tripeptide glycyl-histidyl-lysine, studied extensively in skin, hair, and connective tissue remodeling research. Its copper-binding structure is of particular interest in studies on collagen synthesis, wound healing, and antioxidant activity at the cellular level. GHK-Cu is popular in both topical and injectable research formats — for injectable protocols, the peptide must be reconstituted with bacteriostatic water before use. Note the distinct blue tint of GHK-Cu solutions once reconstituted, which is characteristic of the copper-peptide complex and not a sign of instability. Use the calculator above to determine the exact draw volume for your vial strength and chosen research dose.",
    image: ghkCuImage,
    imageAlt: "GHK-Cu copper peptide vial 10mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "pt-141",
    name: "PT-141",
    category: "Specialty Research",
    strengths: ["10mg"],
    description:
      "A melanocortin receptor agonist studied for its central nervous system research applications.",
    details:
      "PT-141 (Bremelanotide) is a synthetic peptide that acts as a melanocortin receptor agonist, studied primarily for its central nervous system research applications. Unlike hormone-mimicking peptides that act on peripheral receptors, PT-141's research interest centers on melanocortin receptor activity in the brain. Research doses are typically small relative to standard vial strengths, so use the custom dose field above for precise sub-milligram calculations rather than relying on rounded estimates.",
  },
  {
    slug: "epithalon",
    name: "Epithalon",
    category: "Growth & Anti-Aging",
    strengths: ["10mg"],
    description:
      "A synthetic tetrapeptide studied for its role in telomerase activation and longevity research.",
    details:
      "Epithalon (also spelled Epitalon) is a synthetic tetrapeptide modeled after a naturally occurring pineal gland peptide, studied for its proposed role in telomerase activation and longevity research. It is commonly cycled in longevity research protocols rather than dosed continuously. Calculate your reconstitution ratio above before starting a new vial, and keep a consistent water volume across a research cycle so that concentration — and therefore draw volume per dose — stays predictable.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
