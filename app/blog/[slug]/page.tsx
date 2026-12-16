import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getPosts, renderArticle } from "@/lib/blog";
import { profile } from "@/lib/portfolio";
import { PostMeta } from "@/components/post-preview";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

async function getPost(params: Props["params"]) {
  const { slug } = await params;
  return getPosts().find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, url, date, cover } = await getPost(params);
  const images = [cover ?? "/og-home.png"];
  return {
    title, description, keywords: null, alternates: { canonical: url },
    openGraph: {
      type: "article", title, description, url, publishedTime: date,
      authors: [profile.name], siteName: profile.name, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Article({ params }: Props) {
  const post = await getPost(params);
  const { sections, html } = renderArticle(post.body);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.description, datePublished: post.date,
    url: `https://arunbhat.com${post.url}`,
    image: `https://arunbhat.com${post.cover ?? "/og-home.png"}`,
    author: { "@type": "Person", name: profile.name, url: "https://arunbhat.com/" },
  };
  const contents = (
    <ul>
      {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
    </ul>
  );
  return (
    <article className="blog-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Link className="button-text" href="/blog/"><ArrowLeft size={16} /> All posts</Link>
      <header className="post-heading">
        <div>
          <PostMeta post={post} />
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <span className="byline">By <Link href="/#about">{profile.name}</Link></span>
        </div>
        {post.cover && <Image src={post.cover} alt="" width={1200} height={900} unoptimized loading="eager" />}
      </header>
      <div className="post-reading">
        {sections.length > 1 && (
          <nav className="post-contents" aria-label="Article contents">
            <div><h2>In this article</h2>{contents}</div>
            <details><summary>In this article</summary>{contents}</details>
          </nav>
        )}
        <div className="post-body">
          <div dangerouslySetInnerHTML={{ __html: html }} />
          <Link className="button-text" href="/blog/"><ArrowLeft size={16} /> All posts</Link>
        </div>
      </div>
    </article>
  );
}
