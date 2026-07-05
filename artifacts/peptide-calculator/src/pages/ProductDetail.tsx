import { Link, useParams } from "wouter";
import { Seo } from "@/components/Seo";
import { getProductBySlug, products } from "@/data/products";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return <NotFound />;
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title={`${product.name} — Research Peptide`}
        description={product.description}
        keywords={[product.name, product.category, "peptide reconstitution", "peptide calculator"]}
        path={`/products/${product.slug}`}
      />

      <nav className="mb-8 text-sm text-black/50">
        <Link href="/products" className="hover:text-black">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      {product.image && (
        <div className="mb-8 aspect-[3/2] w-full max-w-md overflow-hidden rounded-2xl border border-black/10 bg-[#f7f8fb]">
          <img
            src={product.image}
            alt={product.imageAlt ?? `${product.name} peptide vial`}
            loading="eager"
            decoding="async"
            width={600}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <p className="text-xs font-semibold uppercase tracking-wide text-[#7c8ecf]">
        {product.category}
      </p>
      <h1 className="mt-2 text-3xl md:text-4xl font-bold text-black">{product.name}</h1>
      <p className="mt-4 text-base text-black/70">{product.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {product.strengths.map((s) => (
          <span
            key={s}
            className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-black/70"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-black/10 bg-[#f7f8fb] p-6">
        <h2 className="text-lg font-bold text-black">Research Notes</h2>
        <p className="mt-2 text-sm text-black/70">{product.details}</p>
      </div>

      <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 text-center">
        <h2 className="text-lg font-bold text-black">Calculate Your Dose</h2>
        <p className="mt-2 text-sm text-black/60">
          Use the peptide calculator to determine the exact draw volume for {product.name} based
          on your vial strength and reconstitution water.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
        >
          Open Calculator
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="text-lg font-bold text-black mb-4">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="rounded-xl border border-black/10 p-4 hover:border-black/30 transition-colors"
            >
              <p className="text-sm font-semibold text-black">{p.name}</p>
              <p className="mt-1 text-xs text-black/50 line-clamp-2">{p.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
