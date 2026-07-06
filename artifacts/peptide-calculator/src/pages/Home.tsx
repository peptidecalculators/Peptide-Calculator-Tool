import { Link } from "wouter";
import { Seo } from "@/components/Seo";
import { PeptideCalculator } from "@/components/calculator/PeptideCalculator";
import { Reviews } from "@/components/Reviews";
import { AuthorBio } from "@/components/AuthorBio";
import { ArticleSection } from "@/components/ArticleSection";
import heroImage from "@/assets/hero-doctor.webp";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogPosts";

export default function Home() {
  return (
    <div>
      <Seo
        title="Peptide Calculator Accurate Dosage Reconstitution & Syringe Units free"
        description="Avoid reconstitution mistakes Calculate peptide doses in seconds. Free tool for Accurate Peptide Dosage and Reconstitution"
        keywords={[
          "peptide calculator",
          "peptide reconstitution calculator",
          "peptide dosing calculator",
          "syringe units calculator",
          "bacteriostatic water calculator",
        ]}
        path="/"
        appendSiteName={false}
      />

      <section className="relative overflow-hidden bg-[#eef1f8]">
        <img
          src={heroImage}
          alt="Peptide calculator research vials DSIP, GHK-Cu, and ARA-290 with reconstitution syringe and research doctor"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 md:py-28 text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black drop-shadow-sm">
            Peptide Calculator Accurate &amp; Made Simple: Dosage, Reconstitution &amp; Syringe
            Units
          </h1>
          <p className="mt-4 text-sm md:text-base text-black/70 max-w-xl mx-auto">
            Avoid reconstitution mistakes: enter vial size, water, and target dose to get the
            exact syringe units to draw. Free, no sign-up required.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 -mt-10 md:-mt-16 pb-16 relative">
        <h2 className="text-2xl md:text-3xl font-bold text-black text-center mb-6">
          Peptide Calculator
        </h2>
        <PeptideCalculator />

        <p className="mt-8 text-center text-xs text-black/40">
          For informational and research purposes only. Always confirm calculations with a
          qualified professional.
        </p>
      </div>

      <ArticleSection />

      <section className="bg-[#f7f8fb] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-black">Featured Products</h2>
            <Link href="/products" className="text-sm font-semibold text-black hover:underline">
              View all products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                data-testid={`link-home-product-${p.slug}`}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-black/30 hover:shadow-sm transition-all"
              >
                {p.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f7f8fb]">
                    <img
                      src={p.image}
                      alt={p.imageAlt ?? `${p.name} peptide vial`}
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={267}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#7c8ecf]">
                    {p.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-black">{p.name}</h3>
                  <p className="mt-2 text-sm text-black/60 line-clamp-3">{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-black">From the Blog</h2>
            <Link href="/blog" className="text-sm font-semibold text-black hover:underline">
              View all articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                data-testid={`link-home-blog-${post.slug}`}
                className="rounded-2xl border border-black/10 bg-white p-5 hover:border-black/30 hover:shadow-sm transition-all"
              >
                <h3 className="text-lg font-bold text-black line-clamp-2">{post.title}</h3>
                <p className="mt-2 text-sm text-black/60 line-clamp-3">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ArticleSection />

      <Reviews />

      <AuthorBio />
    </div>
  );
}
