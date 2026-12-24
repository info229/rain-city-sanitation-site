import type { MetadataRoute } from "next";
import { blogPosts, industryPages } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

// Last meaningful content change per page (YYYY-MM-DD). Update the date when a page's
// content changes so search engines get an accurate lastmod instead of the build time.
// Earlier milestones: original launch 2026-05-14, SEO foundation and Night redesign 2026-12-23.
// Round 4 SEO pass (2026-12-23): titles, descriptions, headings, FAQs and copy changed on every page.
const SEO_POLISH = "2026-12-23";

const pages: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: SEO_POLISH },
  { path: "/junk-removal", lastModified: SEO_POLISH },
  { path: "/storm-debris-yard-waste-removal", lastModified: SEO_POLISH },
  { path: "/roof-moss-removal", lastModified: SEO_POLISH },
  { path: "/pressure-washing", lastModified: SEO_POLISH },
  { path: "/instant-quote", lastModified: SEO_POLISH },
  { path: "/what-we-take", lastModified: SEO_POLISH },
  { path: "/areas-we-serve", lastModified: SEO_POLISH },
  { path: "/blog", lastModified: SEO_POLISH },
  { path: "/business-services", lastModified: SEO_POLISH },
  { path: "/privacy-policy", lastModified: SEO_POLISH },
  { path: "/terms-of-service", lastModified: SEO_POLISH },
  { path: "/accessibility", lastModified: SEO_POLISH },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...pages,
    ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastModified: SEO_POLISH })),
    ...industryPages.map((industry) => ({ path: `/business-services/${industry.slug}`, lastModified: SEO_POLISH })),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: route.lastModified,
  }));
}
