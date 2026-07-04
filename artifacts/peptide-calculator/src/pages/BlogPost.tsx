import { Link, useParams } from "wouter";
import { Seo } from "@/components/Seo";
import { getPostBySlug, blogPosts } from "@/data/blogPosts";
import NotFound from "@/pages/not-found";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFound />;
  }

  const related = post.relatedSlugs
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Seo
        title={post.title}
        description={post.metaDescription}
        keywords={post.keywords}
        path={`/blog/${post.slug}`}
      />

      <nav className="mb-8 text-sm text-black/50">
        <Link href="/blog" className="hover:text-black">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-black line-clamp-1">{post.title}</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-black leading-tight">{post.title}</h1>
      <p className="mt-4 text-base text-black/60">{post.excerpt}</p>

      <article className="mt-8 space-y-5">
        {post.content.map((paragraph, i) => (
          <p key={i} className="text-base leading-relaxed text-black/80">
            {paragraph}
          </p>
        ))}
      </article>

      <div className="mt-10 rounded-2xl border border-black/10 bg-[#f7f8fb] p-6 text-center">
        <h2 className="text-lg font-bold text-black">Ready to calculate your dose?</h2>
        <p className="mt-2 text-sm text-black/60">
          Use our free peptide calculator to work out concentration, draw volume, and syringe
          units.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
        >
          Open Calculator
        </Link>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-lg font-bold text-black mb-4">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="rounded-xl border border-black/10 p-4 hover:border-black/30 transition-colors"
              >
                <p className="text-sm font-semibold text-black line-clamp-2">{r.title}</p>
                <p className="mt-1 text-xs text-black/50 line-clamp-2">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
