import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogPosts";

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "DMCA", href: "/dmca" },
];

export function Footer() {
  const featuredProducts = products.slice(0, 6);
  const featuredPosts = blogPosts.slice(0, 6);

  return (
    <footer className="border-t border-black/10 bg-white" data-testid="footer">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <span className="text-lg font-bold tracking-tight text-black">
              PEPTIDE<span className="text-[#7c8ecf]">CALC</span>
            </span>
            <p className="mt-3 text-sm text-black/60 max-w-xs">
              A free peptide reconstitution and dosing calculator built for researchers, with
              guides, protocols, and product references.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase()}`}
                  className="rounded-full border border-black/10 p-2 text-black/60 hover:text-black hover:border-black/30 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-black">Products</h3>
            <ul className="mt-3 space-y-2">
              {featuredProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    data-testid={`link-footer-product-${p.slug}`}
                    className="text-sm text-black/60 hover:text-black transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-sm font-medium text-black hover:underline">
                  View all products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-black">Blog</h3>
            <ul className="mt-3 space-y-2">
              {featuredPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    data-testid={`link-footer-blog-${post.slug}`}
                    className="text-sm text-black/60 hover:text-black transition-colors line-clamp-1"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-sm font-medium text-black hover:underline">
                  View all articles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-black">Company</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about" data-testid="link-footer-about" className="text-sm text-black/60 hover:text-black transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" data-testid="link-footer-contact" className="text-sm text-black/60 hover:text-black transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/" data-testid="link-footer-calculator" className="text-sm text-black/60 hover:text-black transition-colors">
                  Peptide Calculator
                </Link>
              </li>
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="text-sm text-black/60 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-black/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-black/40">
            © {new Date().getFullYear()} PeptideCalc. For research and educational purposes only.
          </p>
          <p className="text-xs text-black/40">Not for human or veterinary use.</p>
        </div>
      </div>
    </footer>
  );
}
