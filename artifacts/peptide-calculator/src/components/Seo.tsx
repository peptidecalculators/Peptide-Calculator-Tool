import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  appendSiteName?: boolean;
}

function setMetaTag(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function Seo({ title, description, keywords, path, appendSiteName = true }: SeoProps) {
  useEffect(() => {
    const fullTitle = appendSiteName ? `${title} | Peptide Calculator` : title;
    document.title = fullTitle;

    setMetaTag("description", description);
    if (keywords && keywords.length > 0) {
      setMetaTag("keywords", keywords.join(", "));
    }

    setMetaTag("og:title", fullTitle, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:type", "website", "property");

    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", fullTitle);
    setMetaTag("twitter:description", description);

    if (path) {
      const origin = window.location.origin;
      setLinkTag("canonical", `${origin}${path}`);
    }
  }, [title, description, keywords, path]);

  return null;
}
