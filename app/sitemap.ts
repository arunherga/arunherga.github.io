import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/", "/blog/", ...getPosts().map(post => post.url)]
    .map(path => ({ url: `https://arunbhat.com${path}` }));
}
