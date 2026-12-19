import type { MetadataRoute } from "next";
import { ARTICLES } from "../lib/articles";
import { CITY_PAGES, CITY_PAGES_PUBLIC } from "../lib/cityPages";

const SITE = "https://blastsky.com";

// Change a date only when that page's content really changes.
// (Using "today" on every build makes Google distrust the dates.)
const PAGES: { path: string; updated: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "", updated: "2026-11-08", changeFrequency: "weekly", priority: 1 },
  { path: "/guides", updated: "2026-11-08", changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", updated: "2026-11-07", changeFrequency: "yearly", priority: 0.5 },
  { path: "/contact", updated: "2026-11-07", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", updated: "2026-11-07", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", updated: "2026-11-07", changeFrequency: "yearly", priority: 0.3 },
];

// The old /fireworks and /fireworks/new-year pages redirect to the home page,
// so they are intentionally not listed here.
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = ARTICLES.map((a) => ({ path: `/guides/${a.slug}`, updated: a.date, changeFrequency: "monthly" as const, priority: 0.7 }));
  const cities = (CITY_PAGES_PUBLIC ? CITY_PAGES : []).map((c) => ({ path: `/${c.slug}`, updated: "2026-11-12", changeFrequency: "monthly" as const, priority: 0.8 }));
  return [...PAGES, ...cities, ...articles].map((p) => ({
    url: `${SITE}${p.path}`,
    lastModified: new Date(p.updated),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
