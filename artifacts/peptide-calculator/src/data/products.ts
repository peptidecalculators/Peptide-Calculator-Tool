export interface Product {
  slug: string;
  name: string;
  category: string;
  strengths: string[];
  description: string;
  details: string;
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
      "BPC-157 is one of the most researched peptides for soft tissue and gastrointestinal healing models. Researchers commonly reconstitute it with bacteriostatic water and use the peptide calculator above to determine precise draw volumes for their protocols.",
  },
  {
    slug: "tb-500",
    name: "TB-500",
    category: "Recovery & Repair",
    strengths: ["5mg", "10mg"],
    description:
      "A synthetic fragment of Thymosin Beta-4 studied for its role in cell migration and tissue regeneration research.",
    details:
      "TB-500 is frequently paired with BPC-157 in research stacks focused on recovery. Use the reconstitution calculator to confirm the correct concentration before drawing up a research dose.",
  },
  {
    slug: "mots-c",
    name: "MOTS-c",
    category: "Metabolic",
    strengths: ["10mg"],
    description:
      "A mitochondrial-derived peptide studied for its influence on metabolic regulation and cellular energy research.",
    details:
      "MOTS-c research spans metabolic health, exercise mimicry, and mitochondrial function. Precise dosing matters — our calculator helps researchers avoid reconstitution errors.",
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    category: "Growth & Anti-Aging",
    strengths: ["2mg", "5mg"],
    description:
      "A growth-hormone releasing hormone analogue studied for its extended half-life in research models.",
    details:
      "Often studied alongside Ipamorelin, CJC-1295 requires careful reconstitution math. Enter your vial strength and water volume above to calculate the exact draw.",
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Growth & Anti-Aging",
    strengths: ["2mg", "5mg"],
    description:
      "A selective growth hormone secretagogue studied for its targeted mechanism with minimal off-target research effects.",
    details:
      "Ipamorelin is commonly stacked with CJC-1295. Use the calculator to match your vial strength with your preferred bacteriostatic water volume.",
  },
  {
    slug: "semaglutide",
    name: "Semaglutide",
    category: "Metabolic",
    strengths: ["5mg", "10mg"],
    description:
      "A GLP-1 receptor agonist studied extensively in metabolic and appetite-regulation research.",
    details:
      "Semaglutide research protocols require precise micro-dosing. Our calculator supports custom dose entry down to fractions of a milligram.",
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    category: "Metabolic",
    strengths: ["10mg", "15mg", "20mg"],
    description:
      "A dual GIP/GLP-1 receptor agonist studied for its role in metabolic and glycemic research models.",
    details:
      "Tirzepatide vials often come in higher strengths. Select or enter your custom strength above to calculate accurate syringe units.",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Skin & Rejuvenation",
    strengths: ["50mg"],
    description:
      "A copper peptide complex studied for skin, hair, and tissue remodeling research applications.",
    details:
      "GHK-Cu is popular in topical and injectable research formats. Use the calculator to determine draw volume for injectable research protocols.",
  },
  {
    slug: "pt-141",
    name: "PT-141",
    category: "Specialty Research",
    strengths: ["10mg"],
    description:
      "A melanocortin receptor agonist studied for its central nervous system research applications.",
    details:
      "PT-141 research doses are typically small. Use the custom dose field above for precise sub-milligram calculations.",
  },
  {
    slug: "epithalon",
    name: "Epithalon",
    category: "Growth & Anti-Aging",
    strengths: ["10mg"],
    description:
      "A synthetic tetrapeptide studied for its role in telomerase activation and longevity research.",
    details:
      "Epithalon is commonly cycled in longevity research protocols. Calculate your reconstitution ratio above before starting a new vial.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
