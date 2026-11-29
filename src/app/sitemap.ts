import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/work";
import { listCourses, listPosts } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const top = ["", "/services", "/solutions", "/work", "/about", "/about/team", "/about/journey", "/technologies", "/courses", "/blog", "/careers", "/contact", "/support", "/partner", "/register", "/privacy", "/terms", "/cookies"];
  const entries: MetadataRoute.Sitemap = top.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: p === "" ? "weekly" : "monthly", priority: p === "" ? 1 : ["/services", "/courses", "/blog", "/solutions"].includes(p) ? 0.9 : 0.6 }));
  for (const s of services) entries.push({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now, priority: 0.8 });
  for (const s of solutions) entries.push({ url: `${SITE_URL}/solutions/${s.slug}`, lastModified: now, priority: 0.7 });
  for (const c of caseStudies) entries.push({ url: `${SITE_URL}/work/${c.slug}`, lastModified: now, priority: 0.7 });
  {
    const [courses, posts] = await Promise.all([listCourses(), listPosts()]);
    for (const c of courses) entries.push({ url: `${SITE_URL}/courses/${c.slug}`, lastModified: now, priority: 0.8 });
    for (const p of posts) entries.push({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updated_at), priority: 0.8 });
  }
  return entries;
}
