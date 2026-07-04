import { Link } from "wouter";
import { Seo } from "@/components/Seo";
import { blogPosts } from "@/data/blogPosts";

export default function Blog() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <Seo
        title="Peptide Research Blog"
        description="Guides and research overviews on peptide reconstitution, dosing math, storage, and individual peptide compounds like BPC-157, TB-500, and Semaglutide."
        keywords={["peptide blog", "peptide research articles", "reconstitution guides", "peptide dosing guides"]}
        path="/blog"
      />

      <header className="mb-12 text-center">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-black">Blog</h1>
        <p className="mt-3 text-sm md:text-base text-black/60 max-w-2xl mx-auto">
          Practical guides on peptide reconstitution, dosing calculations, and research overviews
          for common compounds.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            data-testid={`link-blog-${post.slug}`}
            className="rounded-2xl border border-black/10 bg-white p-6 hover:border-black/30 hover:shadow-sm transition-all flex flex-col"
          >
            <h2 className="text-lg font-bold text-black line-clamp-2">{post.title}</h2>
            <p className="mt-2 text-sm text-black/60 line-clamp-3 flex-1">{post.excerpt}</p>
            <span className="mt-4 text-xs font-semibold text-[#7c8ecf]">Read article →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
