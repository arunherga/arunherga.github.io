import type { Metadata } from "next";
import { PostPreview } from "@/components/post-preview";
import { getPosts } from "@/lib/blog";
import { profile } from "@/lib/portfolio";

const title = `Blog — ${profile.name}`;
const description = `Articles and research by ${profile.name}, including company analysis and notes on investing.`;
export const metadata: Metadata = {
  title, description, keywords: [profile.name, "blog", "company research"],
  alternates: { canonical: "/blog/" },
  openGraph: { type: "website", title, description, url: "/blog/", siteName: profile.name, images: ["/og-home.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-home.png"] },
};

export default function Blog() {
  return (
    <>
      <header className="blog-heading">
        <h1>Blog<span>.</span></h1>
        <p>Writing by {profile.name}</p>
      </header>
      <div className="blog-list">
        {getPosts().map(post => <PostPreview key={post.slug} post={post} />)}
      </div>
    </>
  );
}
