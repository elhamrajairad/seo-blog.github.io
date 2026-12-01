import { getAllPosts } from "../lib/posts";
import { site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const posts = getAllPosts();
  return [
    { url: `${site.url}/`, lastModified: new Date() },
    { url: `${site.url}/blog`, lastModified: new Date() },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
    })),
  ];
}
