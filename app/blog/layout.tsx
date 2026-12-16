import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./blog.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader blog />
      <main id="main" className="wrap blog-pages">
        <div id="top">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
