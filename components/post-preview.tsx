import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3 } from "lucide-react";
import type { Post } from "@/lib/blog";
import "./post-preview.css";

export function PostMeta({ post }: { post: Post }) {
  return (
    <span className="post-meta">
      <time dateTime={post.date}>{post.dateLabel}</time>
      <span><Clock3 size={14} aria-hidden="true" /> {post.minutes} min read</span>
    </span>
  );
}

export function PostPreview({ post }: { post: Post }) {
  return (
    <article>
      <Link className="post-preview" href={post.url} aria-label={post.title}>
        {post.cover && <Image src={post.cover} alt="" width={1200} height={900} unoptimized />}
        <div className="post-intro">
          <PostMeta post={post} />
          <h2>{post.title}</h2>
          <p>{post.description}</p>
          <span className="post-link">Read article <ArrowRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}
