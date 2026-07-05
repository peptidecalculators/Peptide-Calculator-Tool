import { Link } from "wouter";
import { Seo } from "@/components/Seo";
import { products } from "@/data/products";

export default function Products() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <Seo
        title="Research Peptide Products"
        description="Browse research peptide products including BPC-157, TB-500, Semaglutide, Tirzepatide, and more. Use our calculator to determine reconstitution and dosing."
        keywords={["research peptides", "peptide products", "BPC-157", "TB-500", "Semaglutide", "Tirzepatide"]}
        path="/products"
      />

      <header className="mb-12 text-center">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">Products</h1>
        <p className="mt-3 text-sm md:text-base text-black/60 max-w-2xl mx-auto">
          A reference list of commonly studied research peptides. Select a product to learn more,
          or head to the{" "}
          <Link href="/" className="underline hover:text-black">
            peptide calculator
          </Link>{" "}
          to work out your reconstitution math.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            data-testid={`link-product-${p.slug}`}
            className="overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-black/30 hover:shadow-sm transition-all"
          >
            {p.image && (
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#f7f8fb]">
                <img
                  src={p.image}
                  alt={p.imageAlt ?? `${p.name} peptide vial`}
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#7c8ecf]">
              {p.category}
            </p>
            <h2 className="mt-2 text-xl font-bold text-black">{p.name}</h2>
            <p className="mt-2 text-sm text-black/60">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.strengths.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-black/70"
                >
                  {s}
                </span>
              ))}
            </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-black/10 bg-[#f7f8fb] p-8 text-center">
        <h2 className="text-xl font-bold text-black">Not sure how to reconstitute?</h2>
        <p className="mt-2 text-sm text-black/60 max-w-lg mx-auto">
          Read our{" "}
          <Link href="/blog/how-to-reconstitute-peptides" className="underline hover:text-black">
            step-by-step reconstitution guide
          </Link>{" "}
          or jump straight to the{" "}
          <Link href="/" className="underline hover:text-black">
            calculator
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
