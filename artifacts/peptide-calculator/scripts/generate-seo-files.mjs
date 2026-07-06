import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "..", "public");

const domainsEnv = process.env.REPLIT_DOMAINS || process.env.REPLIT_DEV_DOMAIN || "";
const firstDomain = domainsEnv.split(",")[0]?.trim();
const siteUrl = process.env.SITE_URL || (firstDomain ? `https://${firstDomain}` : "https://example.com");

const productSlugs = [
  "bpc-157",
  "ghk-cu",
  "dsip",
  "ara-290",
];

const blogSlugs = [
  "how-to-calculate-peptide-dosage-beginners-guide",
  "how-to-reconstitute-peptides-bacteriostatic-water",
  "bac-water-calculator-explained",
  "peptide-units-conversion-chart",
  "how-to-read-insulin-syringe",
  "bpc-157-dosage-calculator",
  "tb-500-reconstitution-dosage-guide",
  "semaglutide-dosage-calculator",
  "tirzepatide-calculator-guide",
  "how-to-mix-peptide-blend-stack",
  "how-long-does-reconstituted-peptide-last",
  "common-peptide-dosing-mistakes",
  "peptide-calculator-vs-manual-math",
  "peptide-half-life-explained",
  "peptide-calculator-faq",
  "ghk-cu-peptide-calculator-guide",
  "cjc-1295-dosage-calculator",
  "ipamorelin-dosage-calculator",
  "mots-c-peptide-calculator",
  "nad-peptide-calculator",
  "peptide-research-safety-checklist",
];

const staticPaths = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/products", priority: "0.8", changefreq: "weekly" },
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
  { path: "/about", priority: "0.5", changefreq: "monthly" },
  { path: "/contact", priority: "0.5", changefreq: "monthly" },
  { path: "/privacy-policy", priority: "0.3", changefreq: "yearly" },
  { path: "/terms", priority: "0.3", changefreq: "yearly" },
  { path: "/dmca", priority: "0.3", changefreq: "yearly" },
];

const productPaths = productSlugs.map((slug) => ({
  path: `/products/${slug}`,
  priority: "0.7",
  changefreq: "monthly",
}));

const blogPaths = blogSlugs.map((slug) => ({
  path: `/blog/${slug}`,
  priority: "0.6",
  changefreq: "monthly",
}));

const allPaths = [...staticPaths, ...productPaths, ...blogPaths];

const today = new Date().toISOString().split("T")[0];

const urlEntries = allPaths
  .map(
    ({ path: p, priority, changefreq }) => `  <url>
    <loc>${siteUrl}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap, "utf-8");

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf-8");

console.log(`Generated sitemap.xml and robots.txt for ${siteUrl} with ${allPaths.length} URLs`);
