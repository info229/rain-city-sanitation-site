import type { MetadataRoute } from "next";
import { blogPosts, industryPages } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

// Last meaningful content change per page (YYYY-MM-DD). Update the date when a page's
// content changes so search engines get an accurate lastmod instead of the build time.
const ORIGINAL_LAUNCH = "2026-05-14";
const SEO_FOUNDATION = "2026-12-23";
const NIGHT_REDESIGN = "2026-12-23";

const pages: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: SEO_FOUNDATION },
  { path: "/junk-removal", lastModified: NIGHT_REDESIGN },
  { path: "/storm-debris-yard-waste-removal", lastModified: SEO_FOUNDATION },
  { path: "/roof-moss-removal", lastModified: SEO_FOUNDATION },
  { path: "/pressure-washing", lastModified: SEO_FOUNDATION },
  { path: "/instant-quote", lastModified: SEO_FOUNDATION },
  { path: "/what-we-take", lastModified: SEO_FOUNDATION },
  { path: "/areas-we-serve", lastModified: ORIGINAL_LAUNCH },
  { path: "/blog", lastModified: ORIGINAL_LAUNCH },
  { path: "/business-services", lastModified: ORIGINAL_LAUNCH },
  { path: "/privacy-policy", lastModified: ORIGINAL_LAUNCH },
  { path: "/terms-of-service", lastModified: ORIGINAL_LAUNCH },
  { path: "/accessibility", lastModified: ORIGINAL_LAUNCH },
];

// Industry pages whose visible copy changed in the SEO update.
const industryUpdated: Record<string, string> = {
  "retail-companies": SEO_FOUNDATION,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...pages,
    ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastModified: ORIGINAL_LAUNCH })),
    ...industryPages.map((industry) => ({
      path: `/business-services/${industry.slug}`,
      lastModified: industryUpdated[industry.slug] ?? ORIGINAL_LAUNCH,
    })),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "/" : route.path}`,
    lastModified: route.lastModified,
  }));
}
