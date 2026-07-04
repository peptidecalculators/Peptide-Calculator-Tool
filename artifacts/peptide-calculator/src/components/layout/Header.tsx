import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search } from "lucide-react";

const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Peptide Calculator", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" data-testid="link-logo" className="flex items-center gap-2 shrink-0">
          <span className="text-xl md:text-2xl font-bold tracking-tight text-black">
            PEPTIDE<span className="text-[#7c8ecf]">CALC</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-black text-white" : "text-black/70 hover:bg-black/5 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Search"
            data-testid="button-search"
            className="rounded-full p-2 text-black/60 hover:bg-black/5 hover:text-black transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href="/contact"
            data-testid="link-get-started"
            className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden rounded-full p-2 text-black"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-black/10 bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-black/80 hover:bg-black/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
