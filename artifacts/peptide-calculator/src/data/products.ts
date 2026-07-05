import bpc157Image from "@/assets/bpc-157.webp";
import ghkCuImage from "@/assets/ghk-cu.webp";
import dsipImage from "@/assets/dsip.webp";
import ara290Image from "@/assets/ara-290.webp";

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
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Skin & Rejuvenation",
    strengths: ["10mg", "50mg"],
    description:
      "A copper peptide complex studied for skin, hair, and tissue remodeling research applications.",
    details:
      "GHK-Cu is a naturally occurring copper complex of the tripeptide glycyl-histidyl-lysine, studied extensively in skin, hair, and connective tissue remodeling research. Its copper-binding structure is of particular interest in studies on collagen synthesis, wound healing, and antioxidant activity at the cellular level. GHK-Cu is popular in both topical and injectable research formats — for injectable protocols, the peptide must be reconstituted with bacteriostatic water before use. Note the distinct blue tint of GHK-Cu solutions once reconstituted, which is characteristic of the copper-peptide complex and not a sign of instability. Use the calculator above to determine the exact draw volume for your vial strength and chosen research dose.",
    image: ghkCuImage,
    imageAlt: "GHK-Cu copper peptide vial 10mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "dsip",
    name: "DSIP",
    category: "Sleep & Recovery",
    strengths: ["5mg"],
    description:
      "Delta Sleep-Inducing Peptide, studied for its role in sleep-cycle regulation and stress-response research.",
    details:
      "DSIP (Delta Sleep-Inducing Peptide) is a naturally occurring neuropeptide first isolated from rabbit brain tissue, studied primarily for its association with delta-wave (deep) sleep regulation. Research interest also extends to its potential role in modulating stress hormone response and circadian rhythm signaling. DSIP is supplied as a lyophilized powder in 5mg vials and must be reconstituted with bacteriostatic water before use in a research setting. Because DSIP research protocols typically call for very small microgram doses, accurate reconstitution math is essential — use the peptide calculator above to confirm the correct concentration and syringe unit reading before drawing a dose. Store reconstituted DSIP refrigerated and shielded from light between uses.",
    image: dsipImage,
    imageAlt: "DSIP delta sleep-inducing peptide vial 5mg research use only for peptide calculator reconstitution",
  },
  {
    slug: "ara-290",
    name: "ARA-290",
    category: "Specialty Research",
    strengths: ["10mg"],
    description:
      "An erythropoietin-derived peptide (Cibinetide) studied for tissue-protective and anti-inflammatory research applications.",
    details:
      "ARA-290 (Cibinetide) is a synthetic peptide derived from the structure of erythropoietin, engineered to interact with the innate repair receptor without stimulating red blood cell production. Research has focused on its tissue-protective, anti-inflammatory, and neuropathic pain-related properties in preclinical models. ARA-290 is supplied as a lyophilized powder in 10mg vials and requires reconstitution with bacteriostatic water prior to use. Given the precision required for research dosing, use the calculator above to determine the correct draw volume and syringe units for your specific vial strength and study protocol. Store reconstituted vials refrigerated and use within the standard research window for peptide stability.",
    image: ara290Image,
    imageAlt: "ARA-290 Cibinetide peptide vial 10mg research use only for peptide calculator reconstitution",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
