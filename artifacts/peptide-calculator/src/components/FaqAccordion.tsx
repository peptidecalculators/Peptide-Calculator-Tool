import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

const faqs: FaqItem[] = [
  {
    question: "What is a peptide reconstitution calculator?",
    answer:
      "It's a tool that converts your vial size, water volume, and desired dose into the exact liquid amount (in mL or syringe units) needed for a single injection.",
  },
  {
    question: "How much bacteriostatic water should I add?",
    answer:
      "This depends on the total mg in the vial and how small you want each unit dose to be. More water creates a more dilute solution, useful for smaller, precise doses; less water creates a more concentrated one.",
  },
  {
    question: "How long does a mixed peptide last?",
    answer:
      "Once reconstituted with bacteriostatic water, most peptides remain stable for a limited window when refrigerated. Always check the specific peptide's guidance, as stability varies by compound.",
  },
  {
    question: "Is this calculator free to use?",
    answer: "Yes, no signup is required to calculate your dose.",
  },
  {
    question: "What does reconstitution mean for peptides?",
    answer:
      "Reconstitution means mixing peptide powder with a liquid (usually bacteriostatic water) to turn it into an injectable solution.",
  },
  {
    question: "What is bacteriostatic water?",
    answer:
      "It's sterile water with a tiny amount of benzyl alcohol added, which prevents bacterial growth. This lets you use the same vial for multiple doses safely.",
  },
  {
    question: "Can I use sterile water or saline instead?",
    answer:
      "Sterile water works for single, immediate-use doses. Saline isn't recommended for reconstitution since it can affect peptide stability. For multi-dose vials, bacteriostatic water is the standard choice.",
  },
  {
    question: "Why does adding more water change the units I draw?",
    answer:
      "Because units are based on volume, not just peptide amount, adding more water lowers concentration, so you need to draw a larger volume to get the same dose — meaning more units on the syringe.",
  },
  {
    question: "How many units should I draw?",
    answer:
      "This is calculated as: (Desired dose ÷ Concentration) × 100. The simplest way is to enter your numbers in the calculator to get the exact unit mark.",
  },
  {
    question: "How do I convert between mcg and mg?",
    answer:
      "1 mg = 1,000 mcg. To convert mg to mcg, multiply by 1,000. To convert mcg to mg, divide by 1,000.",
  },
  {
    question: "What size insulin syringe should I use?",
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Small doses → 30-unit syringe (most precise)</li>
        <li>Medium doses → 50-unit syringe</li>
        <li>Larger doses → 100-unit syringe</li>
      </ul>
    ),
  },
  {
    question: "What if my dose is not a whole number of units?",
    answer:
      "Round to the nearest measurable line on your syringe. If it's a large rounding gap, consider adjusting your water volume so future doses land on cleaner unit numbers.",
  },
  {
    question: "Is this calculator medical advice?",
    answer:
      "No. It's a math tool for research and educational purposes only, not a substitute for professional medical guidance.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.question}
            className="rounded-xl border border-black/10 overflow-hidden bg-white"
            data-testid={`faq-item-${index}`}
          >
            <h2 className="m-0">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                data-testid={`button-faq-toggle-${index}`}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-semibold text-black text-sm md:text-base"
              >
                <span>{faq.question}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 text-black/50"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 text-sm md:text-base text-black/70 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
